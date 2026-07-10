import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { cities as frontendCities } from '../src/data/cities.js'
import { transportData } from './data/transport.js'
import { attractions as backendAttractions } from './data/attractions.js'
import { accommodation, accommodationTiers } from './data/accommodation.js'
import { food as backendFood, foodTiers } from './data/food.js'
import { tips as backendTips, tipsLevelColor } from './data/tips.js'
import { parseCtripTrains } from './ctripParser.js'
import { testConnection, initDB } from './db.js'
import { register, login, getProfile, updateProfile, saveTrip, updateTrip, getTrips, getTripDetail, deleteTrip } from './routes.js'
import { authMiddleware } from './auth.js'

// 合并前端完整城市列表 + 后端补充城市
const cities = [...frontendCities]

// 从前端 cities.js 构建景点映射（统一字段名）
const attractions = {}
for (const city of frontendCities) {
  const list = []
  // 免费景点
  if (city.freeAttractions) {
    for (const a of city.freeAttractions) {
      list.push({
        id: a.name,
        name: a.name,
        price: 0,
        fullPrice: 0,
        studentPrice: 0,
        duration: a.duration || '1-2h',
        type: a.type || 'culture',
        rating: a.rating || 4.5,
        free: true,
        tips: a.playTip || a.tip || ''
      })
    }
  }
  // 付费景点
  if (city.paidAttractions) {
    for (const a of city.paidAttractions) {
      list.push({
        id: a.name,
        name: a.name,
        price: a.fullPrice || a.price || 0,
        fullPrice: a.fullPrice || a.price || 0,
        studentPrice: a.studentPrice || 0,
        duration: a.duration || '2-3h',
        type: a.type || 'culture',
        rating: a.rating || 4.5,
        free: false,
        tips: a.playTip || a.tip || ''
      })
    }
  }
  attractions[city.id] = list
}

// 合并后端的景点数据（如果有前端没有的城市）
for (const [cityId, list] of Object.entries(backendAttractions)) {
  if (!attractions[cityId]) {
    attractions[cityId] = list.map(a => ({
      ...a,
      fullPrice: a.fullPrice || a.price || 0,
      studentPrice: a.studentPrice || 0
    }))
  }
}

// 从前端 cities.js 构建美食映射
const food = {}
for (const city of frontendCities) {
  if (city.food) {
    food[city.id] = {
      must: city.food.filter(f => f.level === 'must'),
      recommended: city.food.filter(f => f.level === 'recommended'),
      local: city.food.filter(f => f.level === 'local'),
      avgDailyCost: { min: 30, max: 80 }
    }
  }
}
// 合并后端美食数据
for (const [cityId, data] of Object.entries(backendFood)) {
  if (!food[cityId]) food[cityId] = data
}

// 从前端 cities.js 构建贴士映射
const tips = {}
for (const city of frontendCities) {
  if (Array.isArray(city.cityTips)) {
    tips[city.id] = city.cityTips.map(t => ({ content: t, level: 'normal' }))
  }
}
// 合并后端贴士
for (const [cityId, list] of Object.entries(backendTips)) {
  if (!tips[cityId]) tips[cityId] = list
}
tips.general = backendTips.general || []

// 简单内存缓存（5分钟内相同查询不重复请求携程）
const trainCache = new Map()
const CACHE_TTL = 5 * 60 * 1000  // 5分钟
const MAX_CACHE_SIZE = 500 // 最大缓存条目数

// 清理过期缓存条目
function cleanExpiredCache() {
  const now = Date.now()
  for (const [key, val] of trainCache) {
    if (now - val.timestamp > CACHE_TTL) trainCache.delete(key)
  }
  // 如果仍超限，删除最旧的
  if (trainCache.size > MAX_CACHE_SIZE) {
    const entries = [...trainCache.entries()].sort((a, b) => a[1].timestamp - b[1].timestamp)
    const toRemove = entries.slice(0, entries.length - MAX_CACHE_SIZE)
    toRemove.forEach(([k]) => trainCache.delete(k))
  }
}

// 每10分钟清理一次
setInterval(cleanExpiredCache, 10 * 60 * 1000)

// 简单速率限制（每IP每分钟最多30次请求）
const rateLimitMap = new Map()
function simpleRateLimit(req, res, next) {
  const ip = req.ip || 'unknown'
  const now = Date.now()
  const record = rateLimitMap.get(ip)
  if (record && now - record.start < 60000) {
    if (record.count >= 30) {
      return res.status(429).json({ code: 429, message: '请求过于频繁，请稍后再试' })
    }
    record.count++
  } else {
    rateLimitMap.set(ip, { count: 1, start: now })
  }
  next()
}

// 认证接口专用速率限制（每IP每分钟最多5次）
const authRateLimitMap = new Map()
function authRateLimit(req, res, next) {
  const ip = req.ip || 'unknown'
  const now = Date.now()
  const record = authRateLimitMap.get(ip)
  if (record && now - record.start < 60000) {
    if (record.count >= 5) {
      return res.status(429).json({ code: 429, message: '登录尝试过于频繁，请1分钟后再试' })
    }
    record.count++
  } else {
    authRateLimitMap.set(ip, { count: 1, start: now })
  }
  next()
}

// 每5分钟清理速率限制记录
setInterval(() => {
  rateLimitMap.clear()
  authRateLimitMap.clear()
}, 5 * 60 * 1000)

const app = express()
const PORT = 3001

// 安全响应头
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('X-XSS-Protection', '1; mode=block')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  next()
})

app.use(simpleRateLimit)

// CORS：开发环境localhost，生产环境从环境变量读取
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',')
  : ['http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:3000']
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true)
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 86400
}))

// 限制请求体大小（防止超大JSON撑爆内存和数据库）
app.use(express.json({ limit: '1mb' }))

// 带重试的fetch
async function fetchWithRetry(url, options = {}, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, {
        ...options,
        signal: AbortSignal.timeout(12000)
      })
      if (res.ok) return res
      // 4xx/5xx 不重试直接返回
      return res
    } catch (e) {
      console.log(`  fetch attempt ${i + 1} failed: ${e.message}`)
      if (i < retries - 1) {
        await new Promise(r => setTimeout(r, 1000 * (i + 1)))  // 递增等待
      }
    }
  }
  return null
}

// 12306降级方案：至少拿到车次时刻表（无票价）
async function query12306(from, to, queryDate) {
  // 城市名→电报码
  const stationCodes = {
    '北京': 'BJP', '北京南': 'VNP', '北京西': 'BXP', '北京东': 'BOP',
    '上海': 'SHH', '上海虹桥': 'AOH', '上海南': 'SNH',
    '济南': 'JGK', '济南西': 'JGK', '青岛': 'QDK', '天津': 'TJP', '天津西': 'TXP',
    '南京': 'NJH', '南京南': 'NKH', '杭州': 'HZH', '杭州东': 'HKH',
    '苏州': 'SZH', '无锡': 'WXH', '武汉': 'WHN', '长沙': 'CSQ',
    '郑州': 'ZZF', '西安': 'XAY', '成都': 'CDW', '重庆': 'CQW',
    '广州': 'GZQ', '深圳': 'SZQ', '厦门': 'XMS', '大连': 'DLT',
    '沈阳': 'SYT', '哈尔滨': 'HBB', '太原': 'TYV', '石家庄': 'SJP',
    '合肥': 'HFH', '南昌': 'NCG', '昆明': 'KMM', '贵阳': 'GIW',
    '福州': 'FZS', '南宁': 'NNZ', '兰州': 'LZJ', '银川': 'YQJ',
    '西宁': 'XNO', '乌鲁木齐': 'WAR', '呼和浩特': 'HHC',
    '徐州': 'XZH', '洛阳': 'LYF', '桂林': 'GLZ', '三亚': 'SYQ',
  }
  const fromCode = stationCodes[from] || stationCodes[from.replace(/站$/, '')]
  const toCode = stationCodes[to] || stationCodes[to.replace(/站$/, '')]
  if (!fromCode || !toCode) return []

  try {
    const url = `https://kyfw.12306.cn/otn/leftTicket/queryA?leftTicketDTO.train_date=${queryDate}&leftTicketDTO.from_station=${fromCode}&leftTicketDTO.to_station=${toCode}&purpose_codes=ADULT`
    const res = await fetchWithRetry(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json',
        'Referer': 'https://kyfw.12306.cn/otn/leftTicket/init'
      }
    }, 2)
    if (!res || !res.ok) return []
    const data = await res.json()
    const result = data?.data?.result || []
    return result.map(item => {
      const parts = decodeURIComponent(item).split('|')
      if (parts.length < 35) return null
      const trainNo = parts[3]
      let trainType = '普速'
      if (trainNo.startsWith('G')) trainType = '高铁'
      else if (trainNo.startsWith('D')) trainType = '动车'
      else if (trainNo.startsWith('C')) trainType = '城际'
      else if (trainNo.startsWith('K')) trainType = '快速'
      else if (trainNo.startsWith('Z')) trainType = '直达'
      else if (trainNo.startsWith('T')) trainType = '特快'
      return {
        trainNo,
        trainType,
        fromStation: parts[16] || '',
        toStation: parts[17] || '',
        departTime: parts[8] || '',
        arriveTime: parts[9] || '',
        duration: parts[10] || '',
        canBuy: parts[11] === 'Y',
        prices: {}  // 12306不返回票价
      }
    }).filter(Boolean).sort((a, b) => a.departTime.localeCompare(b.departTime))
  } catch (e) {
    return []
  }
}

// 获取推荐车次信息（从携程获取真实票价，12306降级）
app.get('/api/train-ticket', async (req, res) => {
  const { from, to, date } = req.query
  if (!from || !to) {
    return res.json({ code: 400, message: '请提供出发城市和目的地', data: null })
  }

  // 使用默认日期（明天）
  const today = new Date()
  const queryDate = date || formatDateFor12306(new Date(today.getTime() + 86400000))

  // 检查缓存
  const cacheKey = `${from}-${to}-${queryDate}`
  const cached = trainCache.get(cacheKey)
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return res.json({ code: 200, message: 'success', data: cached.data })
  }

  try {
    // 方案1：携程火车票页面获取真实票价（带重试）
    const ctripUrl = `https://trains.ctrip.com/webapp/train/list?ticketType=0&dStation=${encodeURIComponent(from)}&aStation=${encodeURIComponent(to)}&dDate=${queryDate}`
    
    const ctripRes = await fetchWithRetry(ctripUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'zh-CN,zh;q=0.9',
        'Referer': 'https://trains.ctrip.com/'
      }
    }, 3)

    if (ctripRes && ctripRes.ok) {
      const ctripText = await ctripRes.text()
      const trains = parseCtripTrains(ctripText)

      if (trains.length > 0) {
        const responseData = {
          from, to, queryDate, supported: true,
          trainCount: trains.length,
          source: '携程',
          trains
        }
        trainCache.set(cacheKey, { data: responseData, timestamp: Date.now() })
        return res.json({ code: 200, message: 'success', data: responseData })
      }
    }

    // 方案2：携程失败，降级到12306查时刻表（无票价）
    console.log(`携程查询失败，降级到12306: ${from}→${to} ${queryDate}`)
    const trains12306 = await query12306(from, to, queryDate)
    
    if (trains12306.length > 0) {
      const responseData = {
        from, to, queryDate, supported: true,
        trainCount: trains12306.length,
        source: '12306',
        trains: trains12306
      }
      trainCache.set(cacheKey, { data: responseData, timestamp: Date.now() })
      return res.json({ code: 200, message: 'success', data: responseData })
    }

    // 两个都失败
    res.json({
      code: 200, message: 'success',
      data: { from, to, queryDate, supported: false, message: '查询失败，请直接去12306查询', trains: [] }
    })
  } catch (err) {
    console.error('火车票查询错误:', err.message)
    res.json({
      code: 200, message: 'success',
      data: { from, to, supported: false, message: '查询出错，请直接去12306查询', trains: [] }
    })
  }
})

function formatDateFor12306(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// 统一响应格式
const success = (data, message = 'success') => ({
  code: 200,
  message,
  data
})

const error = (message = 'error', code = 400) => ({
  code,
  message,
  data: null
})

// API路由
// 1. 获取所有城市
app.get('/api/cities', (req, res) => {
  res.json(success(cities))
})

// 2. 获取单个城市详情
app.get('/api/cities/:id', (req, res) => {
  const city = cities.find(c => c.id === req.params.id)
  if (!city) {
    return res.json(error('城市不存在', 404))
  }
  const cityAttractions = attractions[req.params.id] || []
  const cityAccommodation = accommodation[req.params.id] || []
  const cityFood = food[req.params.id] || null
  const cityTips = [...(tips[req.params.id] || []), ...tips.general]
  res.json(success({
    ...city,
    attractions: cityAttractions,
    accommodation: cityAccommodation,
    food: cityFood,
    tips: cityTips
  }))
})

// 3. 获取交通信息
app.get('/api/transport', (req, res) => {
  res.json(success(transportData))
})

// 4. 获取城市间交通价格
app.get('/api/transport/route', (req, res) => {
  const { from, to } = req.query
  if (!from || !to) {
    return res.json(error('请提供出发城市和目的地城市'))
  }
  const fromKey = from.toLowerCase()
  const toKey = to.toLowerCase()
  
  let route = null
  if (transportData.routes[fromKey] && transportData.routes[fromKey][toKey]) {
    route = transportData.routes[fromKey][toKey]
  } else if (transportData.routes[toKey] && transportData.routes[toKey][fromKey]) {
    route = transportData.routes[toKey][fromKey]
  }
  
  res.json(success({
    from,
    to,
    route,
    studentDiscount: transportData.studentDiscount,
    cityTransport: transportData.cityTransport[toKey] || null
  }))
})

// 5. 获取景点数据
app.get('/api/attractions/:cityId', (req, res) => {
  const cityAttractions = attractions[req.params.cityId] || []
  res.json(success(cityAttractions))
})

// 6. 获取住宿数据
app.get('/api/accommodation/:cityId', (req, res) => {
  const cityAccommodation = accommodation[req.params.cityId] || []
  res.json(success({
    list: cityAccommodation,
    tiers: accommodationTiers
  }))
})

// 7. 获取餐饮数据
app.get('/api/food/:cityId', (req, res) => {
  const cityFood = food[req.params.cityId] || null
  res.json(success({
    data: cityFood,
    tiers: foodTiers
  }))
})

// 8. 获取避坑指南
app.get('/api/tips/:cityId', (req, res) => {
  const cityTips = tips[req.params.cityId] || []
  res.json(success({
    cityTips,
    generalTips: tips.general,
    levelColor: tipsLevelColor
  }))
})

// 9. 智能生成行程（核心算法接口）
app.post('/api/generate-plan', (req, res) => {
  const { departure, destination, days, budget, preferences, comfortLevel } = req.body
  
  if (!departure || !destination || !days || !budget) {
    return res.json(error('请填写完整的出行参数'))
  }
  if (typeof days !== 'number' || days < 1 || days > 30) {
    return res.json(error('天数需在1-30之间'))
  }
  if (typeof budget !== 'number' || budget < 100 || budget > 100000) {
    return res.json(error('预算需在100-100000之间'))
  }
  if (typeof departure !== 'string' || departure.length > 50) {
    return res.json(error('出发城市不合法'))
  }
  if (typeof destination !== 'string' || destination.length > 50) {
    return res.json(error('目的地城市不合法'))
  }
  
  // 查找城市
  const destCity = cities.find(c => c.name === destination || c.id === destination)
  if (!destCity) {
    return res.json(error('目的地城市暂不支持'))
  }
  
  const cityId = destCity.id
  const cityAttractions = attractions[cityId] || []
  const cityAccom = accommodation[cityId] || []
  const cityFoodData = food[cityId]
  const cityTipsData = [...(tips[cityId] || []), ...tips.general]
  const cityTransportData = transportData.cityTransport[cityId]
  
  // 计算交通费用（中文城市名映射为英文key）
  const cityNameToId = {}
  for (const c of cities) { cityNameToId[c.name] = c.id }
  const fromKey = (cityNameToId[departure] || departure).toLowerCase()
  const toKey = cityId.toLowerCase()
  let transportCost = 0
  let transportInfo = null

  if (transportData.routes[fromKey] && transportData.routes[fromKey][toKey]) {
    transportInfo = transportData.routes[fromKey][toKey]
    transportCost = transportInfo.highSpeed || transportInfo.hardSeat || 100
  } else if (transportData.routes[toKey] && transportData.routes[toKey][fromKey]) {
    transportInfo = transportData.routes[toKey][fromKey]
    transportCost = transportInfo.highSpeed || transportInfo.hardSeat || 100
  } else {
    // 无直达数据，估算
    transportCost = 100 // 默认估算
  }
  
  // 往返交通
  const roundTripTransport = Math.round(transportCost * 2)
  
  // 计算住宿费用
  const nights = days - 1
  const accomTier = comfortLevel || 'budget'
  let accomPricePerNight = 45 // 默认青旅均价
  const hostelOptions = cityAccom.filter(a => a.type === 'hostel' && a.bedPrice)
  if (hostelOptions.length > 0) {
    accomPricePerNight = Math.min(...hostelOptions.map(a => a.bedPrice))
  }
  // 档位调整
  if (accomTier === 'standard') accomPricePerNight *= 1.2
  if (accomTier === 'comfortable') {
    const hotel = cityAccom.find(a => a.type === 'budgetHotel')
    accomPricePerNight = (hotel?.privateRoom && hotel.privateRoom > 0) ? hotel.privateRoom : 140
  }
  
  const totalAccomCost = Math.round(accomPricePerNight * nights)
  
  // 计算餐饮费用
  let foodPerDay = cityFoodData?.avgDailyCost?.min || 35
  if (accomTier === 'comfortable') foodPerDay = cityFoodData?.avgDailyCost?.max || 55
  const totalFoodCost = Math.round(foodPerDay * days)
  
  // 计算市内交通
  const localTransportPerDay = cityTransportData?.avgDaily || 10
  const totalLocalTransport = Math.round(localTransportPerDay * days)
  
  // 景点门票预算
  const freeAttractions = cityAttractions.filter(a => a.free)
  const paidAttractions = cityAttractions.filter(a => !a.free)
  // 优先选免费景点，预算充足选1-2个付费景点
  const maxPaidAttractions = budget > 1500 ? 2 : 1
  const selectedPaidAttractions = paidAttractions
    .sort((a, b) => b.rating - a.rating)
    .slice(0, maxPaidAttractions)
  let totalTicketCost = selectedPaidAttractions.reduce((sum, a) => sum + (a.fullPrice || a.studentPrice || 0), 0)
  
  // 总支出预估
  let totalEstimated = roundTripTransport + totalAccomCost + totalFoodCost + totalLocalTransport + totalTicketCost
  
  // 预算校验
  const budgetRemaining = budget - totalEstimated
  
  // 如果预算不足，进行优化调整
  let suggestions = []
  let optimizedPlan = false
  
  if (budgetRemaining < 0) {
    optimizedPlan = true
    // 尝试优化：减少付费景点
    if (selectedPaidAttractions.length > 0) {
      selectedPaidAttractions.pop()
      totalTicketCost = selectedPaidAttractions.reduce((sum, a) => sum + (a.fullPrice || a.studentPrice || 0), 0)
      suggestions.push('已为您减少付费景点数量，优先选择免费景点')
    }
    // 餐饮降级
    foodPerDay = cityFoodData?.avgDailyCost?.min || 30
    suggestions.push('已为您优化餐饮方案，优先选择本地小吃和平民餐馆')
    // 住宿选最便宜的青旅
    accomPricePerNight = hostelOptions.length > 0 ? Math.min(...hostelOptions.map(a => a.bedPrice)) : 40
    suggestions.push('已为您选择性价比最高的青旅床位')
    
    // 重新计算
    totalEstimated = roundTripTransport + Math.round(accomPricePerNight * nights) + Math.round(foodPerDay * days) + totalLocalTransport + totalTicketCost
  }
  
  // 选择每日景点（免费优先，搭配精选付费景点）
  const selectedAttractions = [...freeAttractions.slice(0, days * 3), ...selectedPaidAttractions]
  // 按天分配景点（简单时序：每天3-4个景点）
  const dailyPlan = []
  const attractionsPerDay = Math.ceil(selectedAttractions.length / days)
  
  for (let i = 0; i < days; i++) {
    const dayAttractions = selectedAttractions.slice(i * attractionsPerDay, (i + 1) * attractionsPerDay)
    dailyPlan.push({
      day: i + 1,
      title: i === 0 ? '抵达与初探' : i === days - 1 ? '返程告别' : `深度游览 Day ${i + 1}`,
      attractions: dayAttractions,
      meals: {
        breakfast: cityFoodData?.local?.[Math.floor(Math.random() * 3)]?.name || '本地早餐店',
        lunch: cityFoodData?.recommended?.[Math.floor(Math.random() * 3)]?.name || '本地小吃',
        dinner: cityFoodData?.local?.[Math.floor(Math.random() * 3) + 1]?.name || '平民餐馆'
      },
      transport: i === 0 ? `抵达${destCity.name}，前往青旅放行李` : i === days - 1 ? '收拾行李，返程' : '市内公共交通/共享单车',
      accommodation: i < nights ? (hostelOptions[0]?.name || '本地青年旅舍') : null
    })
  }
  
  // 预算明细
  const budgetBreakdown = [
    { category: '往返交通', amount: roundTripTransport, icon: 'train', note: '高铁二等座往返（参考价）' },
    { category: '住宿费用', amount: Math.round(accomPricePerNight * nights), icon: 'bed', note: `${nights}晚${accomTier === 'budget' ? '青旅床位' : accomTier === 'standard' ? '青旅/特价房' : '经济酒店'}` },
    { category: '餐饮费用', amount: Math.round(foodPerDay * days), icon: 'food', note: `${days}天本地餐饮` },
    { category: '市内交通', amount: totalLocalTransport, icon: 'bus', note: '地铁/公交/共享单车' },
    { category: '景点门票', amount: Math.round(totalTicketCost), icon: 'ticket', note: `${selectedPaidAttractions.length}个付费景点` }
  ]
  
  res.json(success({
    planId: Date.now().toString(),
    city: destCity,
    params: { departure, destination, days, budget, preferences, comfortLevel },
    transportInfo,
    dailyPlan,
    budgetBreakdown,
    totalEstimated,
    budgetRemaining: budget - totalEstimated,
    suggestions,
    optimizedPlan,
    selectedPaidAttractions,
    selectedAttractions,
    tips: cityTipsData.slice(0, 5),
    recommendedFood: cityFoodData?.must || [],
    recommendedAccom: hostelOptions.slice(0, 2)
  }))
})

// ===================== 用户认证 API =====================
app.post('/api/auth/register', authRateLimit, register)
app.post('/api/auth/login', authRateLimit, login)
app.get('/api/auth/profile', authMiddleware, getProfile)
app.put('/api/auth/profile', authMiddleware, updateProfile)

// ===================== 行程管理 API =====================
app.post('/api/trips', authMiddleware, saveTrip)
app.get('/api/trips', authMiddleware, getTrips)
app.get('/api/trips/:id', authMiddleware, getTripDetail)
app.put('/api/trips/:id', authMiddleware, updateTrip)
app.delete('/api/trips/:id', authMiddleware, deleteTrip)

app.listen(PORT, async () => {
  if (process.env.DATABASE_URL) {
    const connected = await testConnection()
    if (connected) {
      await initDB()
      console.log('[DB] Neon 数据库已连接')
    } else {
      console.warn('[DB] Neon 连接失败，用户/行程功能不可用（城市/景点等只读功能正常）')
    }
  } else {
    console.warn('[DB] 未配置 DATABASE_URL，用户/行程功能不可用')
  }
  console.log(`省途后端服务运行在 http://localhost:${PORT}`)
})
