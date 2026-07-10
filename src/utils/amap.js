/**
 * 高德地图 Web服务 API 封装
 * 文档：https://lbs.amap.com/api/webservice/
 */

const AMAP_KEY = import.meta.env.VITE_AMAP_KEY || ''
const AMAP_SECRET = import.meta.env.VITE_AMAP_SECRET || ''
const BASE_URL = 'https://restapi.amap.com/v3'

// ========== HMAC-SHA256 签名 ==========
async function hmacSha256(message, secret) {
  const encoder = new TextEncoder()
  const keyData = encoder.encode(secret)
  const msgData = encoder.encode(message)
  const cryptoKey = await crypto.subtle.importKey('raw', keyData, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const signature = await crypto.subtle.sign('HMAC', cryptoKey, msgData)
  return Array.from(new Uint8Array(signature)).map(b => b.toString(16).padStart(2, '0')).join('')
}

// ========== 通用请求（带安全签名） ==========
async function amapGet(path, params = {}) {
  const timestamp = Date.now().toString()
  // 按参数名排序拼接签名
  const allParams = { ...params, key: AMAP_KEY }
  if (AMAP_SECRET) {
    allParams.timestamp = timestamp
  }
  // 签名规则：timestamp + key + 其他参数按字母序拼接 + secret
  // 实际高德签名规则：s = timestamp + 某个拼接值
  // 高德官方文档签名方式：sign = hmacsha256(timestamp + secret, secret)
  const sig = AMAP_SECRET ? await hmacSha256(timestamp + AMAP_SECRET, AMAP_SECRET) : ''

  const url = new URL(`${BASE_URL}${path}`)
  url.searchParams.set('key', AMAP_KEY)
  url.searchParams.set('output', 'JSON')
  if (AMAP_SECRET) {
    url.searchParams.set('timestamp', timestamp)
    url.searchParams.set('sig', sig)
  }
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v)
  })
  try {
    const res = await fetch(url.toString())
    const data = await res.json()
    if (data.status === '1' && data.info === 'OK') return data
    console.warn('[AmapAPI]', path, data.info, data.infocode)
    return null
  } catch (e) {
    console.error('[AmapAPI] fetch error:', e)
    return null
  }
}

// ========== 地理编码：城市名 → 城市编码 ==========
const cityCodeCache = {}
export async function getCityCode(cityName) {
  if (cityCodeCache[cityName]) return cityCodeCache[cityName]
  const data = await amapGet('/config/district', { keywords: cityName, subdistrict: 0 })
  if (data && data.districts && data.districts.length > 0) {
    cityCodeCache[cityName] = data.districts[0].adcode
    return cityCodeCache[cityName]
  }
  return ''
}

// ========== 天气查询 ==========
/**
 * 获取城市实时天气+预报
 * @param {string} cityName - 城市名
 * @returns {object} { live: {weather, temperature, windDirection, windPower, humidity, reportTime}, forecasts: [...] }
 */
export async function getWeather(cityName) {
  const adcode = await getCityCode(cityName)
  if (!adcode) return null

  // 实况天气
  const [liveResult, forecastResult] = await Promise.allSettled([
    amapGet('/weather/weatherInfo', { city: adcode, extensions: 'base' }),
    amapGet('/weather/weatherInfo', { city: adcode, extensions: 'all' })
  ])

  const liveData = liveResult.status === 'fulfilled' ? liveResult.value : null
  const forecastData = forecastResult.status === 'fulfilled' ? forecastResult.value : null

  const live = liveData?.lives?.[0] ? {
    weather: liveData.lives[0].weather,
    temperature: liveData.lives[0].temperature,
    windDirection: liveData.lives[0].winddirection,
    windPower: liveData.lives[0].windpower,
    humidity: liveData.lives[0].humidity,
    reportTime: liveData.lives[0].reporttime
  } : null

  const forecasts = forecastData?.forecasts?.[0]?.casts?.map(c => ({
    date: c.date,
    week: c.week,
    dayWeather: c.dayweather,
    nightWeather: c.nightweather,
    dayTemp: c.daytemp,
    nightTemp: c.nighttemp,
    dayWind: c.daywind,
    nightWind: c.nightwind
  })) || []

  return { live, forecasts }
}

// ========== 公交路线规划（含地铁路线） ==========
/**
 * 公交/地铁路线规划
 * @param {string} origin - 起点名称或坐标 "经度,纬度"
 * @param {string} destination - 终点名称或坐标
 * @param {string} city - 城市名
 * @returns {object} { routes: [...], taxiCost: number }
 */
export async function getTransitRoute(origin, destination, city) {
  const citycode = await getCityCode(city)
  if (!citycode) return null

  const data = await amapGet('/direction/transit/integrated', {
    origin,
    destination,
    city: citycode,
    strategy: 0, // 最快
    nightflag: 0,
    extensions: 'all'
  })

  if (!data || !data.route) return null

  // 提取路线摘要
  const routes = data.route.transits.map(tr => {
    const segments = tr.segments || []
    const walking = segments.filter(s => s.walking).reduce((sum, s) => sum + (s.walking?.distance || 0), 0)
    const bus = segments.filter(s => s.bus)
    const busNames = bus.map(s => {
      const buslines = s.bus?.buslines || []
      return buslines.map(bl => bl.name).join(' → ')
    }).filter(Boolean)

    return {
      duration: tr.duration, // 秒
      walking: Math.round(walking),
      cost: tr.cost || 0,
      distance: tr.distance || 0,
      busNames: busNames.length > 0 ? busNames.slice(0, 3) : ['步行/骑行'],
      segmentsCount: segments.length
    }
  })

  // 打车费用（高德返回）
  const taxiCost = data.route?.taxi_cost || 0

  return { routes, taxiCost }
}

// ========== 驾车路线规划（含打车时间和距离） ==========
/**
 * 驾车路线规划
 * @param {string} origin
 * @param {string} destination
 * @returns {object} { distance, duration, taxiCost }
 */
export async function getDrivingRoute(origin, destination) {
  const data = await amapGet('/direction/driving', {
    origin,
    destination,
    strategy: 0 // 最快
  })

  if (!data || !data.route || !data.route.paths?.length) return null

  const path = data.route.paths[0]
  const distance = parseInt(path.distance) / 1000 // km
  const duration = Math.round(parseInt(path.duration) / 60) // 分钟
  const tolls = parseInt(path.tolls || 0)

  return { distance, duration, tolls }
}

// ========== 地点搜索 ==========
/**
 * 搜索地点/POI
 * @param {string} keyword - 搜索关键词
 * @param {string} city - 城市名
 * @param {string} type - POI类型（如 100000 餐饮服务, 120000 商务住宅）
 * @returns {array} [{name, address, location, type}]
 */
export async function searchPlace(keyword, city, type = '') {
  const citycode = await getCityCode(city)
  if (!citycode) return []

  const params = { keywords: keyword, city: citycode, offset: 10 }
  if (type) params.types = type

  const data = await amapGet('/place/text', params)

  if (!data || !data.pois) return []

  return data.pois.map(poi => ({
    name: poi.name,
    address: poi.address || '',
    location: poi.location, // "经度,纬度"
    type: poi.type?.split(';')[0] || '',
    tel: poi.tel || ''
  }))
}

// ========== 酒店搜索（精确匹配具体酒店） ==========
/**
 * 搜索酒店POI，返回第一条匹配的详细数据
 * @param {string} hotelName - 酒店名（含分店），如"汉庭酒店北京天坛南门店"
 * @param {string} city - 城市名
 * @returns {object|null} {name, address, tel, location, rating, biz_ext}
 */
export async function searchHotel(hotelName, city) {
  const citycode = await getCityCode(city)
  if (!citycode) return null

  const data = await amapGet('/place/text', {
    keywords: hotelName,
    city: citycode,
    types: '120000', // 商务住宅-酒店
    offset: 3
  })

  if (!data || !data.pois || data.pois.length === 0) return null

  const poi = data.pois[0]
  return {
    name: poi.name,
    address: poi.address || '',
    tel: poi.tel || '',
    location: poi.location, // "经度,纬度"
    rating: poi.biz_ext?.rating || '',
    cost: poi.biz_ext?.cost || '', // 人均消费
    photos: poi.photos?.map(p => p.url) || []
  }
}

// ========== 周边搜索 ==========
/**
 * 周边搜索（以某个点为中心）
 * @param {string} location - "经度,纬度"
 * @param {string} keyword - 搜索关键词
 * @param {number} radius - 搜索半径（米），默认3000
 * @returns {array}
 */
export async function searchNearby(location, keyword, radius = 3000) {
  const data = await amapGet('/place/around', {
    location,
    keywords: keyword,
    radius,
    offset: 10
  })

  if (!data || !data.pois) return []

  return data.pois.map(poi => ({
    name: poi.name,
    address: poi.address || '',
    location: poi.location,
    distance: parseInt(poi.distance || 0),
    type: poi.type?.split(';')[0] || ''
  }))
}

// ========== 关键词搜索获取坐标 ==========
/**
 * 通过关键词获取地点坐标
 * @param {string} keyword - 地点名称
 * @param {string} city - 城市名
 * @returns {string|null} "经度,纬度" 或 null
 */
export async function getPlaceLocation(keyword, city) {
  const results = await searchPlace(keyword, city)
  if (results.length > 0 && results[0].location) {
    return results[0].location
  }
  return null
}

// ========== 输入提示（自动补全） ==========
/**
 * 输入提示
 * @param {string} keyword - 输入关键词
 * @param {string} city - 城市名
 * @returns {array} [{name, address, location}]
 */
export async function getInputTips(keyword, city) {
  const citycode = await getCityCode(city)
  if (!citycode) return []

  const data = await amapGet('/assistant/inputtips', {
    keywords: keyword,
    city: citycode,
    datatype: 'poi'
  })

  if (!data || !data.tips) return []

  return data.tips
    .filter(t => t.location && t.location.length > 0)
    .map(t => ({
      name: t.name,
      address: t.district || '',
      location: t.location
    }))
}

// ========== 工具函数：坐标格式化 ==========
export function formatCoord(location) {
  if (!location) return ''
  const [lng, lat] = location.split(',')
  return `${(lng / 100).toFixed(4)},${(lat / 100).toFixed(4)}`
}

// ========== 工具函数：时间格式化 ==========
export function formatDuration(seconds) {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  if (h > 0) return `${h}小时${m > 0 ? m + '分' : ''}`
  return `${m}分钟`
}

// ========== 获取城市adcode（带缓存） ==========
export { AMAP_KEY }
