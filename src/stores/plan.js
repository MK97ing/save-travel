import { defineStore } from 'pinia'
import { ref } from 'vue'

// 修补 externalLinks 中因 JSON 序列化丢失的函数字段
function patchExternalLinks(plan) {
  if (!plan || !plan.city) return plan
  const city = plan.city.name
  const from = plan.params?.departure || ''
  const to = plan.params?.destination || city
  const date = plan.params?.startDate || ''
  const accomType = plan.params?.accomType || 'hostel'

  // 如果 externalLinks 完全不存在或太旧，重新生成
  if (!plan.externalLinks || typeof plan.externalLinks !== 'object') {
    plan.externalLinks = generateExternalLinks(from, to, date, accomType, city)
  } else {
    // 修补函数字段（JSON序列化会丢失函数）
    plan.externalLinks.transit = (fromP, toP) => `https://ditu.amap.com/dir?origin=${encodeURIComponent(fromP)}&destination=${encodeURIComponent(toP)}&city=${encodeURIComponent(city)}&mode=bus`
    plan.externalLinks.drive = (fromP, toP) => `https://ditu.amap.com/dir?origin=${encodeURIComponent(fromP)}&destination=${encodeURIComponent(toP)}&city=${encodeURIComponent(city)}&mode=car`
    plan.externalLinks.taxi = (fromP, toP) => `https://ditu.amap.com/dir?origin=${encodeURIComponent(fromP)}&destination=${encodeURIComponent(toP)}&city=${encodeURIComponent(city)}&mode=car`
    plan.externalLinks.search = (kw) => `https://ditu.amap.com/search?query=${encodeURIComponent(kw)}&city=${encodeURIComponent(city)}`
    // 确保必要字段存在
    if (!plan.externalLinks.trainHighSpeed) plan.externalLinks.trainHighSpeed = `https://kyfw.12306.cn/otn/leftTicket/init?linktypeid=dc&fs=${encodeURIComponent(from)}&ts=${encodeURIComponent(to)}${date ? '&train_date=' + date : ''}`
    if (!plan.externalLinks.trainAll) plan.externalLinks.trainAll = plan.externalLinks.trainHighSpeed
    if (!plan.externalLinks.hotelCtrip) plan.externalLinks.hotelCtrip = `https://hotels.ctrip.com/hotels/?countryId=1&city=${encodeURIComponent(city)}`
    if (!plan.externalLinks.hotelAmap) plan.externalLinks.hotelAmap = `https://ditu.amap.com/search?query=${encodeURIComponent(city + ' 经济酒店')}&city=${encodeURIComponent(city)}`
    if (!plan.externalLinks.attractionMap) plan.externalLinks.attractionMap = `https://ditu.amap.com/search?query=${encodeURIComponent(city + '必去景点')}&city=${encodeURIComponent(city)}`
    if (!plan.externalLinks.weather) plan.externalLinks.weather = 'https://www.weather.com.cn/weather/101010100.shtml'
  }
  return plan
}

function generateExternalLinks(from, to, date, accomType, city) {
  const hotelKwMap = { hostel: '青年旅舍', homestay: '民宿', economy: '经济型酒店', hotel: '酒店' }
  const hotelKw = hotelKwMap[accomType] || '青年旅舍'
  return {
    trainHighSpeed: `https://kyfw.12306.cn/otn/leftTicket/init?linktypeid=dc&fs=${encodeURIComponent(from)}&ts=${encodeURIComponent(to)}${date ? '&train_date=' + date : ''}`,
    trainAll: `https://kyfw.12306.cn/otn/leftTicket/init?linktypeid=dc&fs=${encodeURIComponent(from)}&ts=${encodeURIComponent(to)}${date ? '&train_date=' + date : ''}`,
    hotelCtrip: `https://hotels.ctrip.com/hotels/?countryId=1&city=${encodeURIComponent(city)}&keyword=${encodeURIComponent(hotelKw)}`,
    hotelAmap: `https://ditu.amap.com/search?query=${encodeURIComponent(city + ' 经济酒店')}&city=${encodeURIComponent(city)}`,
    attractionMap: `https://ditu.amap.com/search?query=${encodeURIComponent(city + '必去景点')}&city=${encodeURIComponent(city)}`,
    weather: 'https://www.weather.com.cn/weather/101010100.shtml',
    transit: (fromP, toP) => `https://ditu.amap.com/dir?origin=${encodeURIComponent(fromP)}&destination=${encodeURIComponent(toP)}&city=${encodeURIComponent(city)}&mode=bus`,
    drive: (fromP, toP) => `https://ditu.amap.com/dir?origin=${encodeURIComponent(fromP)}&destination=${encodeURIComponent(toP)}&city=${encodeURIComponent(city)}&mode=car`,
    taxi: (fromP, toP) => `https://ditu.amap.com/dir?origin=${encodeURIComponent(fromP)}&destination=${encodeURIComponent(toP)}&city=${encodeURIComponent(city)}&mode=car`,
    search: (kw) => `https://ditu.amap.com/search?query=${encodeURIComponent(kw)}&city=${encodeURIComponent(city)}`
  }
}

export const usePlanStore = defineStore('plan', () => {
  // 安全解析 JSON（防止 localStorage 数据损坏导致崩溃）
  function safeJsonParse(str, fallback) {
    try { return str ? JSON.parse(str) : fallback } catch { return fallback }
  }

  // 从 localStorage 恢复数据
  const savedPlan = localStorage.getItem('plan_currentPlan')
  const savedParams = localStorage.getItem('plan_planParams')

  const currentPlan = ref(savedPlan ? patchExternalLinks(safeJsonParse(savedPlan, null)) : null)
  const planParams = ref(savedParams ? safeJsonParse(savedParams, null) : null)

  // 手动触发持久化（避免 deep watch 的性能开销）
  function persistPlan() {
    if (currentPlan.value) {
      try { localStorage.setItem('plan_currentPlan', JSON.stringify(currentPlan.value)) } catch {}
    } else {
      localStorage.removeItem('plan_currentPlan')
    }
  }

  // 设置规划参数
  const setParams = (params) => {
    planParams.value = params
    try { localStorage.setItem('plan_planParams', JSON.stringify(params)) } catch {}
  }

  // 设置生成结果（此时触发持久化）
  const setResult = (result) => {
    currentPlan.value = result
    persistPlan()
  }

  // 清空
  const clear = () => {
    currentPlan.value = null
    planParams.value = null
    localStorage.removeItem('plan_currentPlan')
    localStorage.removeItem('plan_planParams')
  }

  // 删除行程中的景点
  const removeAttraction = (dayIndex, itemIndex) => {
    if (!currentPlan.value) return

    const day = currentPlan.value.dailyPlan[dayIndex]
    if (!day || !day.items) return

    const removed = day.items[itemIndex]
    if (!removed || removed.type !== 'attraction') return

    day.items.splice(itemIndex, 1)
    // 重新计算门票费用
    if (!removed.free && removed.cost) {
      const ticketItem = currentPlan.value.budgetBreakdown.find(b => b.name === '景点门票')
      if (ticketItem) {
        ticketItem.value = Math.max(0, ticketItem.value - removed.cost)
      }
      // 重新计算总预算
      currentPlan.value.totalEstimated = currentPlan.value.budgetBreakdown.reduce((sum, b) => sum + b.value, 0)
      currentPlan.value.budgetRemaining = currentPlan.value.params.budget - currentPlan.value.totalEstimated
    }
  }

  return {
    currentPlan,
    planParams,
    setParams,
    setResult,
    clear,
    removeAttraction
  }
})
