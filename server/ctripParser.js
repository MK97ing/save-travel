// 携程火车票解析器 - 从携程HTML提取真实票价
export function parseCtripTrains(html) {
  const trains = []
  
  // 匹配每个车次块：<div class="card-white list-item" id="trainlistitemN">...</div>
  // 格式：
  // <div class="time">06:31</div><div class="station">上海虹桥</div>
  // <div class="haoshi">5时47分</div><div class="checi">G532<i ...></div>
  // <div class="time">12:18</div><div class="station">北京南</div>
  // ... <li><strong class="seat-type">二等座</strong><div class="rbox"><div class="price">576</div></div>...
  
  // 按 list-item 分割
  const itemRegex = /<div class="card-white list-item"[^>]*>([\s\S]*?)(?=<div class="card-white list-item"|<div class="list-open"|<\/section>)/g
  let match
  
  while ((match = itemRegex.exec(html)) !== null) {
    const block = match[1]
    
    // 提取车次号：<div class="checi">G532<
    const trainMatch = block.match(/<div class="checi"[^>]*>([A-Z]\d+|\d{2,4})</)
    if (!trainMatch) continue
    const trainNo = trainMatch[1]
    
    // 提取出发/到达时间：<div class="time">06:31</div> 或 <div class="time">12:18<!-- --> </div>
    const timeRegex = /<div class="time">(\d{2}:\d{2})/g
    const times = []
    let tm
    while ((tm = timeRegex.exec(block)) !== null) {
      times.push(tm[1])
    }
    const departTime = times[0] || ''
    const arriveTime = times[1] || ''
    
    // 提取历时：<div class="haoshi">5时47分</div>
    const durMatch = block.match(/<div class="haoshi">([^<]+)</)
    const duration = durMatch ? durMatch[1] : ''
    
    // 提取出发站和到达站
    const stations = block.match(/<div class="station">([^<]+)<\/div>/g)
    const fromStation = stations && stations[0] ? stations[0].replace(/<[^>]+>/g, '') : ''
    const toStation = stations && stations[1] ? stations[1].replace(/<[^>]+>/g, '') : ''
    
    // 判断车次类型
    let trainType = '普速'
    if (trainNo.startsWith('G')) trainType = '高铁'
    else if (trainNo.startsWith('D')) trainType = '动车'
    else if (trainNo.startsWith('C')) trainType = '城际'
    else if (trainNo.startsWith('K')) trainType = '快速'
    else if (trainNo.startsWith('Z')) trainType = '直达'
    else if (trainNo.startsWith('T')) trainType = '特快'
    
    // 票价在下一个 list-open div 中
    // <li><strong class="seat-type">二等座</strong><div class="rbox"><div class="price">576</div></div>
    const prices = {}
    
    // 从当前match的末尾位置开始找对应的list-open
    const afterBlock = html.substring(match.index + match[0].length)
    const openMatch = afterBlock.match(/<div class="list-open">([\s\S]*?)(?=<div class="card-white|<\/section>)/)
    if (openMatch) {
      const openBlock = openMatch[1]
      // 匹配所有座位类型和价格
      const seatRegex = /<strong class="seat-type">([^<]+)<\/strong>[\s\S]*?<div class="price">(\d+\.?\d*)<\/div>/g
      let seatMatch
      while ((seatMatch = seatRegex.exec(openBlock)) !== null) {
        const seatName = seatMatch[1].trim()
        const price = parseFloat(seatMatch[2])
        prices[seatName] = price
      }
    }
    
    if (Object.keys(prices).length > 0 || departTime) {
      trains.push({
        trainNo,
        trainType,
        fromStation,
        toStation,
        departTime,
        arriveTime,
        duration,
        canBuy: true,
        prices
      })
    }
  }
  
  return trains
}
