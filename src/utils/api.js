import { cities } from '../data/cities'
import { getWeather, getTransitRoute, getPlaceLocation } from './amap'

// ===================== 真实跳转URL生成 =====================
// 所有URL都确保在浏览器中可直接打开（非APP唤起协议）

const encode = encodeURIComponent

// ===================== 携程酒店城市ID映射 =====================
// 12306 车票查询
export function getTrainUrl(from, to, date) {
  const dateParam = date ? `&train_date=${date}` : ''
  return `https://kyfw.12306.cn/otn/leftTicket/init?linktypeid=dc&fs=${encode(from)}&ts=${encode(to)}${dateParam}`
}

// 携程酒店查询（PC网页端搜索入口，无需登录即可打开搜索框）
export function getHotelUrl(city, keyword = '青年旅舍') {
  return `https://hotels.ctrip.com/hotels/?countryId=1&city=${encode(city)}&keyword=${encode(keyword)}`
}

// 携程经济酒店
export function getEconomyHotelUrl(city) {
  return `https://hotels.ctrip.com/hotels/?countryId=1&city=${encode(city)}&keyword=${encode('经济型酒店')}`
}

// 携程民宿
export function getHomestayUrl(city) {
  return `https://hotels.ctrip.com/hotels/?countryId=1&city=${encode(city)}&keyword=${encode('民宿')}`
}

// 大众点评 - 城市美食分类页（浏览器直接可用）
export function getDianpingUrl(city, keyword = '') {
  const kw = keyword ? `/search/keyword/1/0_${encode(keyword)}` : '/food'
  return `https://www.dianping.com/${encode(city)}${kw}`
}

// 大众点评必吃榜
export function getDianpingMustEatUrl(city) {
  return `https://www.dianping.com/${encode(city)}/food`
}

// 美团 - 城市美食分类页
export function getMeituanUrl(city, keyword = '美食') {
  return `https://www.meituan.com/${encode(city)}/meishi`
}

// 美团酒店
export function getMeituanHotelUrl(city) {
  return `https://hotel.meituan.com/${encode(city)}/`
}

// 高德地图 - 酒店搜索（ditu.amap.com，浏览器直接可用）
export function getAmapHotelUrl(city, keyword = '酒店') {
  return `https://ditu.amap.com/search?query=${encode(keyword)}&city=${encode(city)}&types=100000`
}

// 高德地图 - 网页版搜索地点（ditu.amap.com，浏览器直接可用）
export function getAmapSearchUrl(keyword, city) {
  return `https://ditu.amap.com/search?query=${encode(keyword || city)}&city=${encode(city || '')}`
}

// 高德地图 - 网页版路线规划（公交/地铁）
export function getAmapTransitUrl(from, to, city) {
  return `https://ditu.amap.com/dir?origin=${encode(from)}&destination=${encode(to)}&mode=bus&city=${encode(city || '')}`
}

// 高德地图 - 网页版路线规划（驾车/打车）
export function getAmapDriveUrl(from, to, city) {
  return `https://ditu.amap.com/dir?origin=${encode(from)}&destination=${encode(to)}&mode=car&city=${encode(city || '')}`
}

// 高德地图 - 网页版打车预估
export function getAmapTaxiUrl(from, to, city) {
  return `https://ditu.amap.com/dir?origin=${encode(from)}&destination=${encode(to)}&mode=car&city=${encode(city || '')}`
}

// 天气预报（根据城市名动态生成URL）
const weatherCityCodes = {
  '北京': '101010100', '上海': '101020100', '广州': '101280101', '深圳': '101280601', '成都': '101270101',
  '重庆': '101040100', '杭州': '101210101', '南京': '101190101', '武汉': '101200101', '长沙': '101250101',
  '西安': '101110101', '天津': '101030100', '青岛': '101120201', '济南': '101120101', '苏州': '101190401',
  '厦门': '101230201', '大连': '101070201', '沈阳': '101070101', '哈尔滨': '101050101', '郑州': '101180101',
  '福州': '101230101', '昆明': '101290101', '贵阳': '101260101', '南宁': '101300101', '桂林': '101300501',
  '丽江': '101291101', '大理': '101291201', '兰州': '101160101', '西宁': '101150101', '乌鲁木齐': '101130101',
  '拉萨': '101140101', '太原': '101100101', '烟台': '101120501', '无锡': '101190201', '合肥': '101220101',
  '石家庄': '101090101', '南昌': '101240101', '长春': '101060101', '呼和浩特': '101080101', '海口': '101310101',
  '三亚': '101310201', '银川': '101170101', '珠海': '101280701', '东莞': '101281601', '佛山': '101280800',
  '洛阳': '101180201', '泉州': '101230501', '漳州': '101230601', '绍兴': '101210501', '延吉': '101260801',
  '敦煌': '101290901', '喀什': '101131201', '长白山': '101060801', '张家界': '101250801', '凤凰古城': '101250901',
  '恩施': '101200901', '乐山': '101271601', '柳州': '101300301', '景德镇': '101240401', '丽水': '101210801',
  '淄博': '101120301'
}
export function getWeatherUrl(city) {
  const code = weatherCityCodes[city] || '101010100'
  return `https://www.weather.com.cn/weather/${code}.shtml`
}

// 携程景点门票（使用携程通用搜索，中文名可用）
export function getCtripTicketUrl(city, attraction) {
  if (attraction) {
    return `https://you.ctrip.com/SearchSite/?query=${encode(attraction)}`
  }
  return `https://you.ctrip.com/SearchSite/?query=${encode(city + '景点')}`
}

// 民宿搜索（途家中文URL不可靠，改用高德）
export function getMinSuUrl(city) {
  return getAmapSearchUrl(city + '民宿', city)
}

// ===================== 12306 实时火车票查询 =====================
const BACKEND_URL = import.meta.env.DEV ? 'http://localhost:3001' : ''  // 开发环境用后端代理，生产环境同域

export async function queryTrainTicket(from, to, date) {
  try {
    const params = new URLSearchParams({ from, to })
    if (date) params.set('date', date)
    const url = `${BACKEND_URL}/api/train-ticket?${params}`
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)  // 15秒超时
    const res = await fetch(url, { signal: controller.signal })
    clearTimeout(timeout)
    const json = await res.json()
    return json.data || { supported: false, trains: [] }
  } catch (e) {
    if (e.name === 'AbortError') {
      return { supported: false, message: '查询超时，请直接去12306查询', trains: [] }
    }
    return { supported: false, message: '查询失败，请直接去12306查询', trains: [] }
  }
}

// ===================== 高铁票价 =====================
const highSpeedRailPrices = {
  '北京': { '上海': 553, '杭州': 604, '南京': 444, '武汉': 520, '长沙': 641, '西安': 515, '成都': 767, '重庆': 727, '青岛': 338, '厦门': 783, '广州': 862, '深圳': 888, '天津': 54, '济南': 185, '郑州': 309, '太原': 190, '哈尔滨': 541, '沈阳': 296, '大连': 481 },
  '上海': { '北京': 553, '杭州': 73, '南京': 134, '武汉': 303, '长沙': 478, '西安': 670, '成都': 661, '重庆': 596, '青岛': 518, '厦门': 411, '广州': 793, '深圳': 876, '天津': 508, '济南': 398, '苏州': 39, '无锡': 50 },
  '杭州': { '北京': 604, '上海': 73, '南京': 118, '武汉': 282, '长沙': 427, '西安': 654, '成都': 615, '重庆': 558, '厦门': 369, '广州': 720, '深圳': 795, '苏州': 111 },
  '南京': { '北京': 444, '上海': 134, '杭州': 118, '武汉': 166, '长沙': 332, '西安': 540, '成都': 510, '重庆': 450, '苏州': 88, '无锡': 79 },
  '广州': { '北京': 862, '上海': 793, '杭州': 720, '深圳': 75, '长沙': 314, '武汉': 465, '厦门': 255, '成都': 566, '重庆': 518, '南宁': 169 },
  '深圳': { '北京': 888, '上海': 876, '广州': 75, '杭州': 795, '长沙': 389, '厦门': 150, '武汉': 538 },
  '成都': { '北京': 767, '上海': 661, '重庆': 146, '杭州': 615, '南京': 510, '西安': 263, '武汉': 344, '长沙': 424, '广州': 566 },
  '重庆': { '北京': 727, '上海': 596, '成都': 146, '杭州': 558, '南京': 450, '西安': 409, '武汉': 262, '长沙': 441, '广州': 518 },
  '西安': { '北京': 515, '上海': 670, '成都': 263, '重庆': 409, '武汉': 455, '郑州': 239, '太原': 178, '长沙': 587 },
  '武汉': { '北京': 520, '上海': 303, '广州': 465, '深圳': 538, '成都': 344, '重庆': 262, '长沙': 165, '南京': 166, '郑州': 245, '西安': 455, '杭州': 282 },
  '长沙': { '北京': 641, '上海': 478, '广州': 314, '深圳': 389, '武汉': 165, '成都': 424, '重庆': 441, '杭州': 427, '西安': 587, '南京': 332, '厦门': 469 },
  '厦门': { '北京': 783, '上海': 411, '杭州': 369, '深圳': 150, '广州': 255, '福州': 66, '泉州': 43, '长沙': 469 },
  '青岛': { '北京': 338, '上海': 518, '济南': 120, '烟台': 62, '大连': 281 },
  '大连': { '北京': 481, '沈阳': 176, '哈尔滨': 403, '长春': 267, '天津': 376, '济南': 425, '上海': 800, '青岛': 281 },
  '天津': { '北京': 54, '济南': 132, '上海': 508, '大连': 376, '青岛': 260 },
  '济南': { '北京': 185, '青岛': 120, '上海': 398, '天津': 132, '郑州': 184, '大连': 425, '烟台': 196 },
  '郑州': { '北京': 309, '西安': 239, '武汉': 245, '济南': 184, '长沙': 351, '上海': 438 },
  '太原': { '北京': 190, '西安': 178 },
  '沈阳': { '北京': 296, '大连': 176, '哈尔滨': 238, '长春': 143 },
  '哈尔滨': { '北京': 541, '沈阳': 238, '大连': 403, '长春': 105 },
  '长春': { '哈尔滨': 105, '沈阳': 143, '大连': 267 },
  '昆明': { '成都': 487, '重庆': 440, '贵阳': 213, '南宁': 390 },
  '贵阳': { '成都': 275, '重庆': 129, '昆明': 213, '长沙': 314 },
  '南宁': { '广州': 169, '昆明': 390, '桂林': 110 },
  '桂林': { '南宁': 110, '广州': 138, '长沙': 180 },
  '丽江': { '昆明': 220, '大理': 52 },
  '大理': { '昆明': 145, '丽江': 52 },
  '福州': { '厦门': 66, '上海': 263 },
  '泉州': { '厦门': 43, '福州': 66 },
  '烟台': { '青岛': 62, '济南': 196, '大连': 222 },
  '苏州': { '上海': 39, '南京': 88, '杭州': 111, '北京': 482, '无锡': 17 },
  '无锡': { '上海': 50, '南京': 79, '苏州': 17 }
}

function getStudentPrice(from, to) {
  const key1 = highSpeedRailPrices[from]?.[to]
  const key2 = highSpeedRailPrices[to]?.[from]
  const fullPrice = key1 || key2 || 400
  return fullPrice  // 返回全价（不再是学生票75折）
}

function getTrainDuration(from, to) {
  const short = ['北京-天津', '天津-北京', '上海-苏州', '苏州-上海', '上海-无锡', '无锡-上海', '广州-深圳', '深圳-广州', '南京-苏州', '苏州-南京', '上海-杭州', '杭州-上海', '沈阳-长春', '长春-哈尔滨', '济南-青岛', '青岛-济南', '厦门-泉州', '泉州-厦门', '厦门-福州', '苏州-无锡', '无锡-苏州']
  const pair = from + '-' + to
  const reversePair = to + '-' + from
  if (short.includes(pair) || short.includes(reversePair)) return '1-2小时'
  const medium = ['北京-济南', '济南-北京', '北京-太原', '太原-北京', '上海-南京', '南京-上海', '武汉-长沙', '长沙-武汉', '广州-长沙', '广州-厦门', '西安-郑州', '郑州-西安', '成都-重庆', '重庆-成都', '沈阳-大连', '大连-沈阳', '北京-沈阳', '昆明-大理', '昆明-丽江', '贵阳-重庆', '广州-桂林', '北京-青岛', '天津-青岛']
  if (medium.some(p => p === pair || p === reversePair)) return '2-4小时'
  return '4-6小时'
}

// ===================== 规划生成主函数（async，接入高德API） =====================
export async function generatePlan(params) {
  const { departure, destination, budget, startDate, days, accomType, locationPref } = params
  const departDate = startDate
  const isLocalTrip = departure === destination

  function success(data) {
    return { code: 200, data: { ...data, success: true }, message: 'success' }
  }

  // 判断是否为组合模式
  const isCombo = params.travelMode === 'combo' && params.comboCities?.length >= 2
  if (isCombo) {
    return generateComboPlan(params, success)
  }

  const city = cities.find(c => c.name === destination)
  const isKnownCity = !!city

  if (!isKnownCity) {
    return success({
      city: {
        name: destination,
        description: '城市数据暂未收录，请通过下方链接实时查询',
        freeAttractions: [],
        paidAttractions: [],
        foodRecommend: [],
        hostelExamples: [],
        foodStreets: [],
        studentFriendly: 70,
        transportHubs: [destination + '站'],
        hostelPrice: { min: 50, max: 90 },
        avgDailyCost: { min: 100, max: 200 }
      },
      isKnownCity: false,
      params,
      dailyPlan: [],
      budgetBreakdown: [],
      budgetTotal: budget,
      totalEstimated: 0,
      budgetRemaining: budget,
      tips: [{ title: '使用提示', content: '该城市暂未收录详细数据，请通过下方"实时查询"入口获取最新信息', level: 'high' }],
      externalLinks: getAllLinks(departure, destination, null, 'hostel'),
      dataSource: '所有信息通过12306/携程/高德/美团等平台实时查询'
    })
  }

  // ========= 高德API实时数据（天气+市内交通） =========
  let weatherData = null
  let localTransitInfo = null

  // 并行请求：天气 + 地点坐标 + 市内交通（全部并行，不串行阻塞）
  const hub = city.transportHubs[0] || (destination + '站')
  const apiPromises = []

  // 天气
  apiPromises.push(
    getWeather(destination).then(data => { weatherData = data }).catch(() => {})
  )

  // 地点坐标（并行获取，不阻塞天气请求）
  const coordPromise = Promise.all([
    getPlaceLocation(hub, destination).catch(() => null),
    getPlaceLocation('市中心', destination).catch(() => null)
  ]).then(([destCoord, downtownCoord]) => {
    if (destCoord && downtownCoord) {
      return getTransitRoute(destCoord, downtownCoord, destination)
        .then(data => { localTransitInfo = data })
        .catch(() => null)
    }
    return null
  })
  apiPromises.push(coordPromise)

  await Promise.allSettled(apiPromises)

  // 从API数据中提取实用信息
  const liveWeather = weatherData?.live || null
  const weatherForecasts = weatherData?.forecasts || []

  // ========= 交通费用 =========
  let transportCost = 0
  let oneWayStudentPrice = 0
  let oneWayDuration = ''

  if (isLocalTrip) {
    // 同城出行：无火车票费用
    transportCost = 0
    oneWayStudentPrice = 0
    oneWayDuration = '同城出行'
  } else {
    // 跨城：高铁往返
    oneWayStudentPrice = getStudentPrice(departure, destination)
    transportCost = oneWayStudentPrice * 2
    oneWayDuration = getTrainDuration(departure, destination)
  }

  // ========= 住宿（根据住宿类型调整价格） =========
  const nights = isLocalTrip ? 0 : days - 1
  // 基准价格取城市酒店价格区间中值
  const basePrice = city.hostelPrice // 字段名保持兼容，值代表酒店价格区间
  const baseAvg = Math.round((basePrice.min + basePrice.max) / 2)
  // 不同住宿类型的倍率：经济酒店1x, 舒适酒店1.5x, 民宿1.2x, 青旅0.5x
  const accomMultiplier = accomType === 'hotel' ? 1.5 : accomType === 'homestay' ? 1.2 : accomType === 'hostel' ? 0.5 : 1
  const hotelAvgPrice = Math.round(baseAvg * accomMultiplier)
  const accomCost = hotelAvgPrice * nights
  const accomTypeLabel = accomType === 'homestay' ? '民宿' : accomType === 'economy' ? '经济型酒店' : accomType === 'hotel' ? '舒适酒店' : '青年旅舍'

  // ========= 餐饮（根据预算调整） =========
  const isRichBudget = budget / days >= 300 // 日均300以上为充裕
  const foodPerDay = isRichBudget ? Math.round(budget * 0.3 / days) : Math.round((city.avgDailyCost.min + city.avgDailyCost.max) / 2 * 0.4)
  const foodCost = foodPerDay * days

  // ========= 市内交通（结合高德API数据优化估算） =========
  // 如果API返回了打车费用，用于校准估算
  const apiTaxiCost = localTransitInfo?.taxiCost || 0
  const localMetroPerDay = 12
  const localTaxiBudget = apiTaxiCost > 0 ? Math.round(apiTaxiCost * 0.6) : 20
  const localTransportCost = (localMetroPerDay + localTaxiBudget) * days

  // ========= 付费景点选择（用全价计算预算）=========
  const maxPaidTotal = budget < 800 ? 0 : (budget < 1200 ? 80 : (budget < 2000 ? 200 : 400))
  let attractionCost = 0
  const selectedPaid = []
  for (const a of city.paidAttractions) {
    const price = a.fullPrice || a.price || a.studentPrice || 0
    if (attractionCost + price <= maxPaidTotal && selectedPaid.length < days * 2) {
      selectedPaid.push(a)
      attractionCost += price
    }
  }

  const totalEstimated = transportCost + accomCost + foodCost + localTransportCost + attractionCost
  const budgetRemaining = budget - totalEstimated

  // ========= 外部实时查询链接 =========
  const externalLinks = getAllLinks(departure, destination, departDate, accomType || 'hostel')

  // ========= 每日行程 =========
  const dailyPlan = generateDailyItinerary(city, days, departure, destination, departDate, selectedPaid, oneWayStudentPrice, isLocalTrip)

  // ========= 预算分解 =========
  const budgetBreakdown = []
  if (isLocalTrip) {
    budgetBreakdown.push(
      { icon: '🚇', name: '市内交通', value: localTransportCost, desc: '地铁/公交为主，偶尔打车 · 点击高德规划具体路线' },
      { icon: '🏨', name: `住宿（${nights}晚${accomTypeLabel}）`, value: accomCost, desc: `约¥${hotelAvgPrice}/晚 · 点击携程查实时房价` },
      { icon: '🍜', name: '餐饮', value: foodCost, desc: `约¥${foodPerDay}/天 · 含早中晚，丰俭由人` },
      { icon: '🎫', name: '景点门票', value: attractionCost, desc: selectedPaid.length ? selectedPaid.map(a => a.name + '¥' + (a.fullPrice || a.price || a.studentPrice)).join('、') : '本方案全部选用免费景点' }
    )
  } else {
    budgetBreakdown.push(
      { icon: '🚄', name: '往返交通', value: transportCost, desc: `${departure}→${destination} 高铁往返约¥${oneWayStudentPrice}/程 · ${oneWayDuration} · 点击12306查实时票价` },
      { icon: '🏨', name: `住宿（${nights}晚${accomTypeLabel}）`, value: accomCost, desc: `约¥${hotelAvgPrice}/晚 · 点击携程查实时房价` },
      { icon: '🍜', name: '餐饮', value: foodCost, desc: `约¥${foodPerDay}/天 · 含早中晚，丰俭由人` },
      { icon: '🚇', name: '市内交通', value: localTransportCost, desc: '地铁+偶尔打车 · 点击高德规划具体路线' },
      { icon: '🎫', name: '景点门票', value: attractionCost, desc: selectedPaid.length ? selectedPaid.map(a => a.name + '¥' + (a.fullPrice || a.price || a.studentPrice)).join('、') : '本方案全部选用免费景点' }
    )
  }

  // ========= 备用景点列表 =========
  const backupPaid = city.paidAttractions.filter(a => !selectedPaid.includes(a))

  // ========= 美食分级 =========
  const mustEatFoods = (city.foodRecommend || []).filter(f => f.level === 'must' || f.level === 'seasonal')
  const localFoods = (city.foodRecommend || []).filter(f => f.level === 'local')
  const hiddenFoods = (city.foodRecommend || []).filter(f => f.level === 'hidden')

  // ========= 通用避坑提示 =========
  const tips = [
    { title: '交通购票', content: '火车票提前15天放票，建议尽早购买；可在12306 APP设置候补，成功率很高', level: 'high' },
    { title: '住宿预订', content: '经济酒店建议提前1-2周在携程预订，节假日/暑期价格翻倍，优先选连锁品牌（汉庭/如家/锦江/全季等）近地铁的门店', level: 'high' },
    { title: '美食防坑', content: '不要在景区门口/火车站附近吃正餐，用高德地图搜附近高分餐厅看评价和人均，大学周边和老居民区最实惠', level: 'medium' },
    { title: '交通路线', content: '市内出行优先地铁/公交，用高德地图查实时路线和到站时间；打车前用高德预估费用防绕路', level: 'medium' },
    { title: '景点预约', content: '博物馆/热门景点大多需要提前在官方公众号预约，周一很多博物馆闭馆，去之前查好', level: 'medium' },
    { title: '备用金', content: '预算外建议留100-200元应急，比如突然下雨买伞、突发打车、想买点特产小吃', level: 'low' }
  ]

  // 城市专属提示
  const cityTips = {
    '西安': { title: '兵马俑防坑', content: '去兵马俑在火车站东广场坐正规游5路(306路)，不要信路边"秦始皇陵"假景点和一日游', level: 'high' },
    '北京': { title: '故宫预约', content: '故宫提前7天20:00在"故宫博物院"小程序放票，现场不售票；周一闭馆；八达岭在德胜门坐877路', level: 'high' },
    '厦门': { title: '鼓浪屿船票', content: '游客从邮轮中心厦鼓码头出发，船票在"厦门轮渡+"公众号提前购买，现场很可能买不到', level: 'high' },
    '重庆': { title: '导航注意', content: '重庆是3D城市，导航可能不准，多问本地人；长江索道买单程即可，不要买往返', level: 'medium' },
    '成都': { title: '熊猫基地', content: '建议7:30前到达，上午熊猫活跃吃竹子，下午多数在睡觉；需提前在公众号预约', level: 'medium' },
    '杭州': { title: '西湖游玩', content: '西湖全免费，沿湖步行/骑行即可，不需要坐高价环湖游船；灵隐寺在飞来峰景区内需另购香花券', level: 'medium' },
    '苏州': { title: '园林选择', content: '四大园林选1-2个即可（推荐拙政园+留园/狮子林），不必全部去，风格相似', level: 'low' },
    '青岛': { title: '海鲜防宰', content: '吃海鲜去正规市场买了加工，问清楚加工费单价；啤酒节期间住宿大涨提前订', level: 'medium' },
    '丽江': { title: '玉龙雪山', content: '大索道票需提前在"丽江旅游集团"公众号抢票，每天7:00放票；注意高反不要剧烈运动', level: 'high' },
    '大理': { title: '洱海骑行', content: '环洱海建议租电动车(约60元/天)或租汽车，骑行一圈120公里比较累，建议选环海西路一段', level: 'medium' },
    '长沙': { title: '省博预约', content: '湖南博物院马王堆汉墓陈列必看，提前3天在公众号预约，周一闭馆', level: 'high' },
    '南京': { title: '中山陵预约', content: '中山陵免费但需预约，周一闭馆；南京博物院同样免费需预约，周一闭馆', level: 'high' },
    '大连': { title: '海鲜防宰+海边风大', content: '不要在俄罗斯风情街/老虎滩门口吃海鲜，去居民区或大学周边小馆；海边风大比内陆凉5-8度，晚上看夜景一定要带外套', level: 'high' },
    '上海': { title: '迪士尼预约', content: '去迪士尼需在官方APP提前购票并预约，建议非节假日工作日去', level: 'high' }
  }

  if (cityTips[city.name]) {
    tips.unshift(cityTips[city.name])
  }

  // 兼容城市数据中的cityTips字段（可能是字符串或数组）
  if (city.cityTips) {
    const tipsList = Array.isArray(city.cityTips)
      ? city.cityTips.map(t => ({ title: '💡 穷游贴士', content: t, level: 'info' }))
      : [{ title: '💡 穷游贴士', content: city.cityTips || '', level: 'info' }]
    tipsList.reverse().forEach(t => tips.unshift(t))
  }

  // 如果有实时天气，添加天气提示
  if (liveWeather) {
    tips.unshift({
      title: `${destination}实时天气`,
      content: `当前${liveWeather.weather} ${liveWeather.temperature}°C，湿度${liveWeather.humidity}%，${liveWeather.windDirection}${liveWeather.windPower}级（数据来源：高德天气，更新时间${liveWeather.reportTime}）`,
      level: liveWeather.weather.includes('雨') || liveWeather.weather.includes('雪') ? 'high' : 'low'
    })
  }

  return success({
    planId: Date.now().toString(),
    city,
    isKnownCity,
    params: { ...params },
    isLocalTrip,
    dailyPlan,
    budgetBreakdown,
    budgetTotal: budget,
    totalEstimated,
    budgetRemaining,
    tips,
    externalLinks,
    // 实时API数据
    liveWeather,
    weatherForecasts,
    localTransitInfo,
    // 预算明细
    oneWayStudentPrice,
    oneWayDuration,
    hotelAvgPrice,
    foodPerDay,
    localMetroPerDay,
    localTaxiBudget,
    freeAttractionsCount: city.freeAttractions.length,
    paidAttractionsSelected: selectedPaid,
    backupPaid,
    mustEatFoods,
    localFoods,
    hiddenFoods,
    transportCost,
    accomCost,
    foodCost,
    localTransportCost,
    attractionCost,
    nights,
    accomType: accomTypeLabel,
    dataSource: `天气数据由高德API实时获取；住宿/餐饮/市内交通为参考估算，所有价格请通过下方链接查询实时数据`
  })
}

// ===================== 多城市组合行程生成 =====================
function generateComboPlan(params, success) {
  const { departure, comboCities, days, budget, startDate, accomType, locationPref } = params
  const departDate = startDate

  // 从routes.js查找匹配线路或使用自定义组合
  const route = params.selectedRoute || null

  // 分配各城市天数（如果route有cityDays则用，否则智能分配）
  const cityList = comboCities
  const totalDays = days
  const cityDaysMap = route?.cityDays || smartAllocateDays(cityList, totalDays)

  // 生成每天的行程
  const dailyPlan = []
  let dayCounter = 0
  let totalTransportCost = 0
  let totalAccomCost = 0
  let totalFoodCost = 0
  let totalAttractionCost = 0
  let totalLocalTransportCost = 0

  const accomMultiplier = accomType === 'hotel' ? 1.5 : accomType === 'homestay' ? 1.2 : accomType === 'hostel' ? 0.5 : 1

  // 为每个城市获取数据并生成行程
  for (let ci = 0; ci < cityList.length; ci++) {
    const city = cities.find(c => c.name === cityList[ci])
    const allocatedDays = cityDaysMap[cityList[ci]] || 1

    if (!city) continue

    const fromCity = ci === 0 ? departure : cityList[ci - 1]
    const toCity = cityList[ci]
    const isLocal = fromCity === toCity
    const trainPrice = isLocal ? 0 : getStudentPrice(fromCity, toCity)
    const trainDuration = isLocal ? '' : getTrainDuration(fromCity, toCity)

    // 中间城市只有单程，最后一个城市加上返程
    totalTransportCost += (ci === 0 ? 0 : trainPrice)
    if (ci === cityList.length - 1) {
      totalTransportCost += getStudentPrice(toCity, departure || cityList[0])
    }

    const baseAvg = Math.round((city.hostelPrice.min + city.hostelPrice.max) / 2)
    const hotelAvg = Math.round(baseAvg * accomMultiplier)
    totalAccomCost += hotelAvg * (allocatedDays - 1) // 每城第一晚为到达日，实际住 allocatedDays-1 晚

    const foodPerDay = Math.round((city.avgDailyCost.min + city.avgDailyCost.max) / 2 * 0.4)
    totalFoodCost += foodPerDay * allocatedDays

    const localTransportPerDay = 20
    totalLocalTransportCost += localTransportPerDay * allocatedDays

    // 生成该城市的每日行程
    const freeList = city.freeAttractions || []
    const allFoods = city.foodRecommend || []
    const allStreets = city.foodStreets || []
    const allPaid = city.paidAttractions || []
    let paidIdx = 0, freeIdx = 0, foodIdx = 0, streetIdx = 0

    // 为该城市分配的景点索引偏移
    const nextFree = () => freeIdx < freeList.length ? freeList[freeIdx++] : null
    const nextPaid = () => paidIdx < allPaid.length ? allPaid[paidIdx++] : null
    const nextFood = () => foodIdx < allFoods.length ? allFoods[foodIdx++] : null
    const nextStreet = () => streetIdx < allStreets.length ? allStreets[streetIdx++] : null

    // 安全提取景点名称（兼容字符串和对象格式）
    const getName = (item) => {
      if (!item) return '未知景点'
      return typeof item === 'string' ? item : (item.name || '未知景点')
    }
    const isFreeAttraction = (item) => {
      if (!item) return false
      return typeof item === 'string' ? true : !!item.free
    }
    const getStudentPrice = (item) => {
      if (!item) return 0
      if (typeof item === 'string') return 0
      return item.studentPrice || item.price || item.fullPrice || 0
    }
    const getFullPrice = (item) => {
      if (!item) return 0
      if (typeof item === 'string') return 0
      return item.fullPrice || item.price || 0
    }

    const cleanName = (name) => (name || '').replace(/\([^)]*\)/g, '').trim()
    const getAttractionTime = (name, isFree) => {
      if (/博物馆|博物院|纪念馆/.test(name)) return '1.5-2h'
      if (/山|湖|园|林|寺|陵|古城|古镇|城墙|遗址/.test(name)) return '2-2.5h'
      if (/街|路|巷|广场|书店|公园/.test(name)) return '1-1.5h'
      return isFree ? '1-1.5h' : '1.5-2h'
    }

    // 复用 makeAttractionItem 和 makeFoodItem 逻辑
    for (let d = 0; d < allocatedDays; d++) {
      dayCounter++
      const isArrivalDay = ci > 0 && d === 0
      const isDepartureDay = ci === cityList.length - 1 && d === allocatedDays - 1

      const dayData = {
        day: dayCounter,
        date: departDate ? formatDate(departDate, dayCounter - 1) : '',
        theme: isArrivalDay
          ? `🚄 前往${city.name}`
          : isDepartureDay
            ? `${city.name}最后打卡 · 返程`
            : `${city.name}深度游 Day${d + 1}`,
        city: city.name,
        items: []
      }

      if (isArrivalDay) {
        // 到达日：交通 + 下午1-2个景点 + 晚饭
        dayData.items.push({
          time: '07:30-11:30', type: 'transport', icon: '🚄',
          title: `${fromCity} → ${toCity}（高铁）`,
          desc: `二等座 · 去12306查实时票价`,
          cost: 0, free: true,
          links: [{ label: '12306查票', url: getTrainUrl(fromCity, toCity, departDate ? formatDate(departDate, dayCounter - 1) : ''), type: 'primary' }]
        })
        dayData.items.push({
          time: '12:00-13:00', type: 'food', icon: '🍜',
          title: '午饭 · 入住酒店',
          desc: `到达${city.name}，入住酒店后找附近美食`,
          cost: 30, free: false,
          links: [
            { label: '携程订酒店', url: getHotelUrl(toCity, '经济型酒店'), type: 'primary' },
            { label: '高德搜美食', url: getAmapSearchUrl('美食', toCity), type: 'normal' }
          ]
        })

        const a1 = nextFree()
        if (a1) {
          const cName = cleanName(getName(a1))
          dayData.items.push({
            time: '14:00-16:00', type: 'attraction', icon: '📸',
            title: cName,
            desc: getAttractionTime(cName, true),
            cost: 0, free: true,
            links: [{ label: '🗺️导航', url: getAmapSearchUrl(cName, toCity), type: 'normal' }]
          })
        }

        const street = nextStreet()
        const food = nextFood()
        dayData.items.push({
          time: '18:00-21:00', type: 'food', icon: '🍢',
          title: `${street || city.name} · ${food?.name || '当地特色'}`,
          desc: food ? `推荐${food.name}  · ${food.where}` : '品尝当地特色小吃',
          cost: food?.price || 40, free: false,
          links: [{ label: '高德搜店', url: getAmapSearchUrl(food?.name || '美食', toCity), type: 'primary' }]
        })
      } else if (isDepartureDay) {
        // 离开日：上午1-2个景点 + 返程
        const m1 = nextFree() || nextPaid()
        if (m1) {
          const cName = cleanName(getName(m1))
          const isFreeM = isFreeAttraction(m1)
          const sPrice = getStudentPrice(m1)
          dayData.items.push({
            time: '09:00-11:00', type: 'attraction', icon: isFreeM ? '📸' : '🎫',
            title: cName,
            desc: isFreeM ? getAttractionTime(cName, true) : `¥${sPrice} · ${getAttractionTime(cName, false)}`,
            cost: sPrice, free: isFreeM,
            links: [
              { label: '🗺️导航', url: getAmapSearchUrl(cName, toCity), type: 'normal' },
              ...(isFreeM ? [] : [{ label: '携程购票', url: getCtripTicketUrl(toCity, getName(m1)), type: 'primary' }])
            ]
          })
          if (!isFreeM) totalAttractionCost += sPrice
        }

        dayData.items.push({
          time: '13:00-17:00', type: 'transport', icon: '🚄',
          title: `${toCity} → ${departure || cityList[0]}（返程高铁）`,
          desc: `二等座 · 去12306查返程票价`,
          cost: 0, free: true,
          links: [{ label: '12306查票', url: getTrainUrl(toCity, departure || cityList[0], ''), type: 'primary' }]
        })
      } else {
        // 中间正常日：3-4个景点 + 午饭 + 晚饭
        const mA = nextFree() || nextPaid()
        if (mA) {
          const cName = cleanName(getName(mA))
          const isFreeA = isFreeAttraction(mA)
          const sPrice = getStudentPrice(mA)
          dayData.items.push({
            time: '09:00-11:00', type: 'attraction', icon: isFreeA ? '🏛️' : '🎫',
            title: cName,
            desc: isFreeA ? getAttractionTime(cName, true) : `¥${sPrice} · ${getAttractionTime(cName, false)}`,
            cost: sPrice, free: isFreeA,
            links: [
              { label: '🗺️导航', url: getAmapSearchUrl(cName, toCity), type: 'normal' },
              ...(isFreeA ? [] : [{ label: '携程购票', url: getCtripTicketUrl(toCity, getName(mA)), type: 'primary' }])
            ]
          })
          if (!isFreeA) totalAttractionCost += sPrice
        }

        const mB = nextFree() || nextPaid()
        if (mB) {
          const cName = cleanName(getName(mB))
          const isFreeB = isFreeAttraction(mB)
          const sPrice = getStudentPrice(mB)
          dayData.items.push({
            time: '11:00-12:30', type: 'attraction', icon: isFreeB ? '📸' : '🎫',
            title: cName,
            desc: isFreeB ? getAttractionTime(cName, true) : `¥${sPrice} · ${getAttractionTime(cName, false)}`,
            cost: sPrice, free: isFreeB,
            links: [
              { label: '🗺️导航', url: getAmapSearchUrl(cName, toCity), type: 'normal' },
              ...(isFreeB ? [] : [{ label: '携程购票', url: getCtripTicketUrl(toCity, getName(mB)), type: 'primary' }])
            ]
          })
          if (!isFreeB) totalAttractionCost += sPrice
        }

        const lunch = nextFood()
        dayData.items.push({
          time: '12:30-13:30', type: 'food', icon: '🍜',
          title: lunch ? `午饭：${lunch.name}` : `${city.name}特色午餐`,
          desc: lunch ? `${lunch.where} · ${lunch.mustOrder ? '必点：' + lunch.mustOrder : ''}` : '用高德搜附近高分餐厅',
          cost: 0, free: false,
          links: [{ label: '高德搜店', url: getAmapSearchUrl(lunch?.name || '美食', toCity), type: 'normal' }]
        })

        const pA = nextPaid() || nextFree()
        if (pA) {
          const cName = cleanName(getName(pA))
          const isFreeA = isFreeAttraction(pA)
          const sPrice = getStudentPrice(pA)
          dayData.items.push({
            time: '14:00-16:00', type: 'attraction', icon: isFreeA ? '🌿' : '🎫',
            title: cName,
            desc: isFreeA ? getAttractionTime(cName, true) : `¥${sPrice} · ${getAttractionTime(cName, false)}`,
            cost: sPrice, free: isFreeA,
            links: [
              { label: '🗺️导航', url: getAmapSearchUrl(cName, toCity), type: 'normal' },
              ...(isFreeA ? [] : [{ label: '携程购票', url: getCtripTicketUrl(toCity, getName(pA)), type: 'primary' }])
            ]
          })
          if (!isFreeA) totalAttractionCost += getStudentPrice(pA)
        }

        const dinner = nextFood()
        const dinnerStreet = nextStreet()
        dayData.items.push({
          time: '18:00-21:00', type: 'food', icon: '🍻',
          title: `${dinnerStreet || city.name} · ${dinner?.name || '当地特色'}`,
          desc: dinner ? `${dinner.name} · ${dinner.where || ''}` : '用高德搜附近高分餐厅',
          cost: 0, free: false,
          links: [{ label: '高德搜店', url: getAmapSearchUrl(dinner?.name || '美食', toCity), type: 'primary' }]
        })
      }

      dailyPlan.push(dayData)
    }
  }

  // 计算总预算（包含城际交通费）
  const totalEstimated = totalTransportCost + totalAccomCost + totalFoodCost + totalLocalTransportCost + totalAttractionCost

  // 预算分解
  const budgetBreakdown = [
    { icon: '🚄', name: '城际交通', value: totalTransportCost, desc: '各城市间高铁+返程，点击12306查实时票价' },
    { icon: '🏨', name: `住宿（${totalDays - 1}晚）`, value: totalAccomCost, desc: '经济型酒店均价' },
    { icon: '🍜', name: '餐饮', value: totalFoodCost, desc: '含每日三餐' },
    { icon: '🚇', name: '市内交通', value: totalLocalTransportCost, desc: '地铁+偶尔打车' },
    { icon: '🎫', name: '景点门票', value: totalAttractionCost, desc: '参考价格' }
  ]

  return success({
    city: { name: comboCities.join('+'), description: `${comboCities.join('→')} ${totalDays}日组合游` },
    isKnownCity: true,
    isCombo: true,
    comboCities: cityList,
    params,
    dailyPlan,
    budgetBreakdown,
    budgetTotal: budget,
    totalEstimated,
    budgetRemaining: budget - totalEstimated,
    tips: [{ title: '组合游提示', content: '城际交通时间请提前在12306查询确认，建议购买联程票或分段购票。各城市住宿建议选近火车站/地铁站的酒店，方便转场。', level: 'info' }],
    externalLinks: {
      train: comboCities.map((c, i) => ({
        from: i === 0 ? departure : comboCities[i - 1],
        to: c,
        url: getTrainUrl(i === 0 ? departure : comboCities[i - 1], c, '')
      }))
    },
    dataSource: '组合线路规划 · 景点/美食数据为静态攻略，交通票价请以12306实时为准'
  })
}

// 智能分配天数
function smartAllocateDays(cityList, totalDays) {
  const n = cityList.length

  // 如果城市数超过总天数，截断城市列表
  const effectiveCities = n > totalDays ? cityList.slice(0, totalDays) : cityList
  const effectiveN = effectiveCities.length
  const effectiveDays = Math.max(effectiveN, totalDays) // 确保至少每城1天
  const map = {}

  if (effectiveN === 1) {
    map[effectiveCities[0]] = totalDays
  } else if (effectiveN === 2) {
    // 2城：60/40分配
    const d1 = Math.ceil(effectiveDays * 0.6)
    map[effectiveCities[0]] = d1
    map[effectiveCities[1]] = effectiveDays - d1
  } else if (effectiveN === 3) {
    // 3城：40/35/25分配
    const d1 = Math.ceil(effectiveDays * 0.4)
    const d2 = Math.ceil((effectiveDays - d1) * 0.6)
    map[effectiveCities[0]] = d1
    map[effectiveCities[1]] = d2
    map[effectiveCities[2]] = effectiveDays - d1 - d2
  } else {
    // 4+城：均匀分配
    const base = Math.floor(effectiveDays / effectiveN)
    const extra = effectiveDays % effectiveN
    effectiveCities.forEach((c, i) => {
      map[c] = base + (i < extra ? 1 : 0)
    })
  }

  // 确保每个城市至少1天，并修正总数不超过totalDays
  const allocated = Object.values(map).reduce((s, v) => s + v, 0)
  if (allocated > totalDays) {
    // 按比例缩减超出的部分
    const excess = allocated - totalDays
    const keys = Object.keys(map).sort((a, b) => map[b] - map[a]) // 天数最多的先减
    for (let i = 0; i < excess; i++) {
      map[keys[i]] = Math.max(1, map[keys[i]] - 1)
    }
  }

  return map
}

// ===================== 生成所有外部链接 =====================
function getAllLinks(from, to, date, accomType) {
  const hotelKw = accomType === 'homestay' ? '民宿' : accomType === 'economy' ? '经济型酒店' : accomType === 'hotel' ? '酒店' : '青年旅舍'
  return {
    trainHighSpeed: getTrainUrl(from, to, date),
    trainAll: getTrainUrl(from, to, date),
    hotelCtrip: getHotelUrl(to, hotelKw),
    hotelCtripEconomy: getEconomyHotelUrl(to),
    hotelCtripHomestay: getHomestayUrl(to),
    hotelMinSu: getMinSuUrl(to),
    hotelAmap: getAmapHotelUrl(to, '经济酒店'),
    foodSearch: getAmapSearchUrl('美食', to),
    foodSnack: getAmapSearchUrl('小吃', to),
    attractionMap: getAmapSearchUrl(to + '必去景点', to),
    attractionCtrip: getCtripTicketUrl(to),
    weather: getWeatherUrl(to),
    transit: (fromP, toP) => getAmapTransitUrl(fromP, toP, to),
    drive: (fromP, toP) => getAmapDriveUrl(fromP, toP, to),
    taxi: (fromP, toP) => getAmapTaxiUrl(fromP, toP, to),
    search: (kw) => getAmapSearchUrl(kw, to)
  }
}

// ===================== 生成每日行程 =====================
function generateDailyItinerary(city, days, departure, destination, departDate, paidAttractions, oneWayPrice, isLocalTrip) {
  const dailyPlan = []
  // 统一免费景点格式（兼容字符串和对象）
  const freeList = (city.freeAttractions || []).map(a => typeof a === 'string' ? { name: a } : a)
  const allPaid = city.paidAttractions || []
  const allFoods = city.foodRecommend || []
  const allStreets = city.foodStreets || []

  // 如果城市有zones数据，按区域路线生成更合理的行程
  const zones = city.zones || []
  const useZones = zones.length > 0

  const hub = city.transportHubs[0] || (destination + '站')
  let paidIdx = 0
  let freeIdx = 0
  let foodIdx = 0
  let streetIdx = 0

  // 安全提取景点名称（兼容字符串和对象格式）
  const getName = (item) => {
    if (!item) return '未知景点'
    return typeof item === 'string' ? item : (item.name || '未知景点')
  }
  const isFreeAttraction = (item) => {
    if (!item) return false
    return typeof item === 'string' ? true : !!item.free
  }
  const getStudentPrice = (item) => {
    if (!item) return 0
    if (typeof item === 'string') return 0
    return item.studentPrice || item.price || item.fullPrice || 0
  }
  const getFullPrice = (item) => {
    if (!item) return 0
    if (typeof item === 'string') return 0
    return item.fullPrice || item.price || 0
  }

  const cleanName = (name) => (name || '').replace(/\([^)]*\)/g, '').trim()

  // 生成一个景点的时间段描述
  const getAttractionTime = (name, isFree) => {
    // 博物馆类一般1.5-2小时
    if (/博物馆|博物院|纪念馆/.test(name)) return '1.5-2h'
    // 山水/园林类2-3小时
    if (/山|湖|园|林|寺|陵|古城|古镇|城墙|遗址/.test(name)) return '2-2.5h'
    // 街区/商业街类1-1.5小时
    if (/街|路|巷|广场|书店|公园/.test(name)) return '1-1.5h'
    return isFree ? '1-1.5h' : '1.5-2h'
  }

  // 获取下一个免费景点（去重）
  const nextFree = () => {
    if (freeIdx < freeList.length) return freeList[freeIdx++]
    return null
  }

  // 获取下一个付费景点
  const nextPaid = () => {
    if (paidIdx < allPaid.length) return allPaid[paidIdx++]
    return null
  }

  // 获取下一个美食（去重）
  const nextFood = () => {
    if (foodIdx < allFoods.length) return allFoods[foodIdx++]
    return null
  }

  // 获取下一个美食街（去重）
  const nextStreet = () => {
    if (streetIdx < allStreets.length) return allStreets[streetIdx++]
    return null
  }

  // 构建一个景点行程项
  const makeAttractionItem = (item, timeSlot, icon, isFree, extra) => {
    const nameStr = getName(item)
    const paid = !isFree ? allPaid.find(p => p.name === nameStr) : null
    // 从原始数据中获取详细信息
    const freeObj = isFree ? freeList.find(f => f.name === nameStr || f.name?.startsWith(nameStr)) : null
    return {
      time: timeSlot,
      type: 'attraction',
      icon,
      title: cleanName(nameStr),
      desc: paid
        ? `¥${getFullPrice(paid)}起 · ${getAttractionTime(nameStr, false)} · ${paid.tips || ''}`
        : getAttractionDesc(nameStr, true),
      cost: paid ? getFullPrice(paid) : 0,
      free: isFree,
      // 新增：博主级信息
      bestTime: paid?.bestTime || freeObj?.bestTime || '',
      photoSpot: paid?.photoSpot || freeObj?.photoSpot || '',
      playTip: paid?.playTip || freeObj?.playTip || '',
      avoidTip: paid?.avoidTip || freeObj?.avoidTip || '',
      zoneTheme: extra?.zoneTheme || '',
      links: [
        { label: '🗺️导航', url: getAmapSearchUrl(cleanName(nameStr), destination), type: 'normal' },
        ...(paid ? [{ label: '携程购票', url: getCtripTicketUrl(destination, paid.name), type: 'primary' }] : [])
      ]
    }
  }

  // 构建美食项
  const makeFoodItem = (food, street, timeSlot, icon, desc) => {
    return {
      time: timeSlot,
      type: 'food',
      icon,
      title: food ? `${food.name}（${food.where}）` : `${street || '美食街'} · 逛吃`,
      desc: desc || (food ? `${food.where} · ${food.mustOrder ? '必点：' + food.mustOrder : food.whyGood || '当地特色美食'}` : `${city.name}特色小吃集中地`),
      cost: 0,
      free: false,
      // 新增
      mustOrder: food?.mustOrder || '',
      whyGood: food?.whyGood || '',
      avoidTip: food?.avoidTip || '',
      links: [
        { label: '高德搜店', url: getAmapSearchUrl(food?.name || street || '美食', destination), type: 'primary' }
      ]
    }
  }

  // ==================== Day1：出发日 ====================
  // 区域路线主题
  const day1Theme = useZones
    ? `📍 ${zones[0].name}：${zones[0].theme}`
    : (isLocalTrip ? `${destination}同城出游 · 精华景点` : `出发抵达${destination} · 初探精华`)

  const day1 = {
    day: 1,
    date: departDate ? formatDate(departDate, 0) : '',
    theme: day1Theme,
    items: []
  }

  if (isLocalTrip) {
    day1.items.push({
      time: '09:00-09:30', type: 'transport', icon: '🚇',
      title: '出发前往第一个景点',
      desc: '同城出行直接地铁/公交前往', cost: 0, free: true,
      links: [{ label: '🗺️高德导航', url: getAmapSearchUrl(freeList[0] || destination, destination), type: 'normal' }]
    })
  } else {
    day1.items.push({
      time: '07:30-11:30', type: 'transport', icon: '🚄',
      title: `${departure}站 → ${hub}（高铁）`,
      desc: `二等座 · 提前在12306查实时票价和车次`,
      cost: 0, free: true,
      links: [{ label: '12306查票', url: getTrainUrl(departure, destination, departDate), type: 'primary' }]
    })
  }

  // 入住+午饭（仅多日行程显示入住）
  if (!isLocalTrip && days >= 2) {
    day1.items.push({
      time: '11:30-13:00', type: 'checkin', icon: '🏨',
      title: '入住酒店 · 午饭',
      desc: '火车站/高铁站乘地铁到酒店办理入住，附近找家店吃午饭',
      cost: 0, free: true,
    links: [
      { label: '🚇地铁路线', url: getAmapTransitUrl(hub, '市中心', destination), type: 'normal' },
      { label: '携程订酒店', url: getHotelUrl(destination, '经济型酒店'), type: 'primary' },
      { label: '附近美食', url: getAmapSearchUrl('美食', destination), type: 'normal' }
    ]
    })
  }

  // 下午：第一个景点（快速打卡一个免费景点）
  const d1a = nextFree()
  if (d1a) {
    day1.items.push(makeAttractionItem(d1a, '13:30-15:30', '📸', true))
  }

  // 下午第二个景点
  const d1b = nextFree() || nextPaid()
  if (d1b) {
    const isFreeB = !allPaid.find(p => p.name === getName(d1b))
    day1.items.push(makeAttractionItem(d1b, '15:30-17:30', isFreeB ? '🌳' : '🎫', isFreeB))
  }

  // 晚上：美食街
  const d1food = nextFood()
  const d1street = nextStreet()
  day1.items.push(makeFoodItem(d1food, d1street, '18:00-21:00', '🍢',
    `${d1street || city.name}美食探索 · ${d1food?.name || '当地特色'}${d1food ? ' · ' + (d1food.where || '') : ''}`))

  dailyPlan.push(day1)

  // ==================== 中间游玩日（每天3-4个景点） ====================
  let zoneIdx = 1 // Day1用了zones[0]，从1开始
  for (let d = 2; d < days; d++) {
    // 确定当天区域主题
    let currentZone = null
    let secondZone = null
    if (useZones && zoneIdx < zones.length) {
      currentZone = zones[zoneIdx]
      if (currentZone.halfDay && zoneIdx + 1 < zones.length) {
        secondZone = zones[zoneIdx + 1]
        zoneIdx += 2
      } else {
        zoneIdx += 1
      }
    }

    const dayTheme = currentZone
      ? `📍 ${currentZone.name}：${currentZone.theme}${secondZone ? ` + ${secondZone.name}` : ''}`
      : (d === 2 ? '经典景点深度游' : d === 3 ? '小众宝藏探索' : `继续探索${destination}`)

    const dayData = {
      day: d,
      date: departDate ? formatDate(departDate, d - 1) : '',
      theme: dayTheme,
      items: []
    }

    // 如果有区域路线，优先从区域景点中选取
    const getZoneAttraction = (zone) => {
      if (!zone) return null
      // 从区域attractions中找到还未使用的景点
      const usedNames = new Set(dayData.items.map(it => it.title))
      for (const attrName of zone.attractions) {
        if (usedNames.has(cleanName(attrName))) continue
        // 在freeList中找
        const freeMatch = freeList.find(f => f.name === attrName || f.name?.startsWith(attrName) || attrName.startsWith(f.name))
        if (freeMatch && freeIdx <= freeList.length) {
          freeIdx++
          return { item: freeMatch, isFree: true }
        }
        // 在allPaid中找
        const paidMatch = allPaid.find(p => p.name === attrName || attrName.startsWith(p.name))
        if (paidMatch && paidIdx <= allPaid.length) {
          paidIdx++
          return { item: paidMatch, isFree: false }
        }
      }
      return null
    }

    // 上午：两个景点（密集打卡）
    let mA = null, mB = null
    if (currentZone) {
      const zA = getZoneAttraction(currentZone)
      mA = zA ? zA.item : (nextFree() || nextPaid())
      if (mA) {
        const isFreeA = zA ? zA.isFree : !allPaid.find(p => p.name === getName(mA))
        dayData.items.push(makeAttractionItem(mA, '09:00-11:00', isFreeA ? '🏛️' : '🎫', isFreeA,
          zA ? { zoneTheme: currentZone.theme } : undefined))
      }
    } else {
      mA = nextFree() || nextPaid()
      if (mA) {
        const isFreeA = !allPaid.find(p => p.name === getName(mA))
        dayData.items.push(makeAttractionItem(mA, '09:00-11:00', isFreeA ? '🏛️' : '🎫', isFreeA))
      }
    }

    if (currentZone) {
      const zB = getZoneAttraction(currentZone)
      mB = zB ? zB.item : (nextFree() || nextPaid())
      if (mB) {
        const isFreeB = zB ? zB.isFree : !allPaid.find(p => p.name === getName(mB))
        dayData.items.push(makeAttractionItem(mB, '11:00-12:30', isFreeB ? '📸' : '🎫', isFreeB,
          zB ? { zoneTheme: currentZone.theme } : undefined))
      }
    } else {
      mB = nextFree() || nextPaid()
      if (mB) {
        const isFreeB = !allPaid.find(p => p.name === getName(mB))
        dayData.items.push(makeAttractionItem(mB, '11:00-12:30', isFreeB ? '📸' : '🎫', isFreeB))
      }
    }

    // 午饭（推荐具体美食）
    const lunch = nextFood()
    dayData.items.push(makeFoodItem(lunch, null, '12:30-13:30', '🍜',
      lunch ? `午饭：${lunch.name}  · ${lunch.where}` : '用高德搜附近高分餐厅'))

    // 下午：1-2个景点
    let pA = null
    if (secondZone) {
      const zP = getZoneAttraction(secondZone)
      pA = zP ? zP.item : (nextPaid() || nextFree())
      if (pA) {
        const isFreeA = zP ? zP.isFree : !allPaid.find(p => p.name === getName(pA))
        dayData.items.push(makeAttractionItem(pA, '14:00-16:00', isFreeA ? '🌿' : '🎫', isFreeA,
          zP ? { zoneTheme: secondZone.theme } : undefined))
      }
    } else {
      pA = nextPaid() || nextFree()
      if (pA) {
        const isFreeA = !allPaid.find(p => p.name === getName(pA))
        dayData.items.push(makeAttractionItem(pA, '14:00-16:00', isFreeA ? '🌿' : '🎫', isFreeA))
      }
    }

    const pB = nextFree()
    if (pB && freeIdx <= freeList.length) {
      dayData.items.push(makeAttractionItem(pB, '16:00-17:30', '🌳', true))
    }

    // 晚上：美食街/夜市
    const dinner = nextFood()
    const dinnerStreet = nextStreet()
    dayData.items.push(makeFoodItem(dinner, dinnerStreet, '18:00-21:00', '🍻',
      `${dinnerStreet || city.name} · ${dinner?.name || '当地特色菜'}${dinner ? ' · ' + (dinner.where || '') : ''}`))

    dailyPlan.push(dayData)
  }

  // ==================== 最后一天：返程 ====================
  if (days >= 2) {
    const lastDay = {
      day: days,
      date: departDate ? formatDate(departDate, days - 1) : '',
      theme: '最后打卡 · 返程',
      items: []
    }

    // 早上：还能塞1-2个景点（选近的、快的）
    const lA = nextFree()
    if (lA) {
      lastDay.items.push(makeAttractionItem(lA, '09:00-10:30', '📸', true))
    }

    const lB = nextFree()
    if (lB && days >= 3) {
      lastDay.items.push(makeAttractionItem(lB, '10:30-12:00', '🌿', true))
    }

    // 买特产/退房
    lastDay.items.push({
      time: '12:00-13:30', type: 'leisure', icon: '🧳',
      title: '退房 · 买特产 · 午饭',
      desc: '退房后去当地超市/特产店买点手信，比景区便宜很多。不要在火车站买！',
      cost: 30, free: false,
      links: []
    })

    // 下午返程
    if (!isLocalTrip) {
      lastDay.items.push({
        time: '14:00-18:00', type: 'transport', icon: '🚄',
        title: `${hub} → ${departure}站（高铁返程）`,
        desc: `二等座 · 提前在12306查返程车次`,
        cost: 0, free: true,
        links: [{ label: '12306查返程票', url: getTrainUrl(destination, departure, departDate ? formatDate(departDate, days - 1) : ''), type: 'primary' }]
      })
    } else {
      lastDay.items.push({
        time: '14:00-17:00', type: 'leisure', icon: '🛍️',
        title: '自由活动 · 收拾回家',
        desc: '可以再去之前没逛完的景点，或者去超市买点特产',
        cost: 0, free: true, links: []
      })
    }

    dailyPlan.push(lastDay)
  }

  return dailyPlan
}

function formatDate(dateStr, addDays) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  d.setDate(d.getDate() + addDays)
  return `${d.getMonth() + 1}月${d.getDate()}日`
}

function getAttractionDesc(name, isFree) {
  if (name.includes('广场')) return '城市地标广场，适合拍照散步，周边通常有商圈'
  if (name.includes('公园')) return '免费开放的城市公园，可以放松休息'
  if (name.includes('街') || name.includes('巷') || name.includes('胡同')) return '特色老街/步行街，逛逛拍拍照，注意不要在里面买太贵的东西'
  if (name.includes('博物馆')) return '免费参观（需提前预约），了解城市历史文化，周一通常闭馆'
  if (name.includes('大学')) return '知名高校，感受学术氛围，需带身份证预约进入'
  if (name.includes('海') || name.includes('滩')) return '海滨景点免费开放，注意防晒防风'
  if (name.includes('山')) return '爬山徒步，穿舒适运动鞋，带水'
  if (name.includes('寺')) return '寺庙古刹，保持安静，注意着装'
  return isFree ? '免费开放的景点，建议游玩1-2小时' : '当地知名景点'
}

// 获取城市列表（兼容原有接口格式）
export function getCities() {
  return Promise.resolve({ code: 200, data: cities, message: 'success' })
}

// AI助手 - 快捷查询建议
export function getAISuggestions(city) {
  return [
    { q: `${city}有哪些必去免费景点？`, url: getAmapSearchUrl(city + '必去景点', city), icon: '🗺️' },
    { q: `${city}哪里吃海鲜/特色菜便宜？`, url: getAmapSearchUrl(city + '特色菜 平价', city), icon: '🍜' },
    { q: `${city}青年旅舍推荐 性价比高`, url: getHotelUrl(city, '青年旅舍 高评分'), icon: '🏨' },
    { q: `${city}夜市在哪里？`, url: getAmapSearchUrl(city + '夜市', city), icon: '🍢' },
    { q: `${city}火车站到市中心怎么走？`, url: getAmapTransitUrl(city + '站', '市中心', city), icon: '🚇' },
    { q: `${city}天气预报`, url: getWeatherUrl(city), icon: '🌤️' },
    { q: `${city}打车费用预估`, url: getAmapTaxiUrl(city + '站', '市中心', city), icon: '🚕' },
    { q: `${city}经济酒店预订`, url: getEconomyHotelUrl(city), icon: '🏢' }
  ]
}



