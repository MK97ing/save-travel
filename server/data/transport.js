// 交通数据 - 基于12306官方公开票价信息（2024-2025年参考价）
// 学生票规则：普速列车硬座半价，硬卧约75折；高铁动车二等座75折
export const transportData = {
  // 出发城市（以上海、北京、广州、武汉、成都为主要枢纽的参考票价）
  departureCities: ['上海', '北京', '广州', '武汉', '成都', '南京', '杭州', '长沙', '郑州', '西安'],
  
  // 各城市间交通参考（普速硬座/高铁二等座，单位：元）
  routes: {
    'shanghai': {
      'hangzhou': { hardSeat: 28.5, hardSleeper: 80, highSpeed: 73, duration: { train: '2h', highSpeed: '45min' }, nightTrain: true },
      'nanjing': { hardSeat: 46.5, hardSleeper: 100, highSpeed: 134.5, duration: { train: '4h', highSpeed: '1h15min' }, nightTrain: true },
      'suzhou': { hardSeat: 14.5, hardSleeper: 65, highSpeed: 39.5, duration: { train: '1h', highSpeed: '25min' }, nightTrain: false },
      'wuhan': { hardSeat: 128.5, hardSleeper: 230, highSpeed: 303, duration: { train: '10h', highSpeed: '4h' }, nightTrain: true },
      'changsha': { hardSeat: 148.5, hardSleeper: 272, highSpeed: 478, duration: { train: '12h', highSpeed: '5h' }, nightTrain: true },
      'xiamen': { hardSeat: 168.5, hardSleeper: 307, highSpeed: 411, duration: { train: '18h', highSpeed: '6h' }, nightTrain: true },
      'qingdao': { hardSeat: 156.5, hardSleeper: 283, highSpeed: 518, duration: { train: '16h', highSpeed: '6.5h' }, nightTrain: true }
    },
    'beijing': {
      'nanjing': { hardSeat: 148.5, hardSleeper: 272, highSpeed: 443.5, duration: { train: '11h', highSpeed: '3.5h' }, nightTrain: true },
      'wuhan': { hardSeat: 152.5, hardSleeper: 279, highSpeed: 520.5, duration: { train: '12h', highSpeed: '4h' }, nightTrain: true },
      'xian': { hardSeat: 138.5, hardSleeper: 255, highSpeed: 515.5, duration: { train: '13h', highSpeed: '4.5h' }, nightTrain: true },
      'qingdao': { hardSeat: 115, hardSleeper: 214, highSpeed: 338, duration: { train: '9h', highSpeed: '3h' }, nightTrain: true },
      'chengdu': { hardSeat: 251, hardSleeper: 456, highSpeed: 778.5, duration: { train: '26h', highSpeed: '8h' }, nightTrain: true }
    },
    'guangzhou': {
      'changsha': { hardSeat: 98, hardSleeper: 182, highSpeed: 314, duration: { train: '8h', highSpeed: '2.5h' }, nightTrain: true },
      'wuhan': { hardSeat: 138.5, hardSleeper: 255, highSpeed: 465, duration: { train: '12h', highSpeed: '4h' }, nightTrain: true },
      'xiamen': { hardSeat: 102, hardSleeper: 190, highSpeed: 283, duration: { train: '10h', highSpeed: '4h' }, nightTrain: true },
      'chengdu': { hardSeat: 224, hardSleeper: 407, highSpeed: 816.5, duration: { train: '25h', highSpeed: '8h' }, nightTrain: true }
    },
    'wuhan': {
      'changsha': { hardSeat: 53.5, hardSleeper: 107, highSpeed: 164.5, duration: { train: '4h', highSpeed: '1.5h' }, nightTrain: true },
      'nanjing': { hardSeat: 83, hardSleeper: 158, highSpeed: 200, duration: { train: '7h', highSpeed: '3h' }, nightTrain: true },
      'hangzhou': { hardSeat: 105, hardSleeper: 196, highSpeed: 285, duration: { train: '9h', highSpeed: '4.5h' }, nightTrain: true },
      'chengdu': { hardSeat: 177.5, hardSleeper: 325, highSpeed: 494, duration: { train: '15h', highSpeed: '7h' }, nightTrain: true },
      'chongqing': { hardSeat: 141.5, hardSleeper: 261, highSpeed: 438, duration: { train: '11h', highSpeed: '5h' }, nightTrain: true },
      'xian': { hardSeat: 135.5, hardSleeper: 247, highSpeed: 479, duration: { train: '11h', highSpeed: '5h' }, nightTrain: true }
    },
    'chengdu': {
      'chongqing': { hardSeat: 46.5, hardSleeper: 100, highSpeed: 154, duration: { train: '4h', highSpeed: '1.5h' }, nightTrain: true },
      'xian': { hardSeat: 112, hardSleeper: 208, highSpeed: 263, duration: { train: '11h', highSpeed: '3.5h' }, nightTrain: true }
    },
    'nanjing': {
      'hangzhou': { hardSeat: 53.5, hardSleeper: 107, highSpeed: 117.5, duration: { train: '5h', highSpeed: '1.5h' }, nightTrain: true },
      'suzhou': { hardSeat: 32.5, hardSleeper: 85, highSpeed: 99.5, duration: { train: '2.5h', highSpeed: '50min' }, nightTrain: false }
    },
    'changsha': {
      'wuhan': { hardSeat: 53.5, hardSleeper: 107, highSpeed: 164.5, duration: { train: '4h', highSpeed: '1.5h' }, nightTrain: true }
    }
  },
  
  // 市内交通参考（单位：元/天）
  cityTransport: {
    'hangzhou': { metro: 8, bus: 4, bike: 0, avgDaily: 12 },
    'nanjing': { metro: 8, bus: 4, bike: 0, avgDaily: 10 },
    'wuhan': { metro: 8, bus: 4, bike: 0, avgDaily: 10 },
    'changsha': { metro: 7, bus: 2, bike: 0, avgDaily: 9 },
    'chengdu': { metro: 8, bus: 2, bike: 0, avgDaily: 10 },
    'chongqing': { metro: 8, bus: 2, monorail: 5, avgDaily: 12 },
    'xian': { metro: 7, bus: 2, bike: 0, avgDaily: 9 },
    'xiamen': { bus: 2, brt: 3, bike: 0, avgDaily: 8 },
    'qingdao': { metro: 6, bus: 2, bike: 0, avgDaily: 8 },
    'suzhou': { metro: 7, bus: 2, bike: 0, avgDaily: 9 }
  },
  
  // 学生票折扣说明
  studentDiscount: {
    hardSeat: 0.5,      // 普速硬座半价
    hardSleeper: 0.75,  // 硬卧约75折
    highSpeed: 0.75,    // 高铁二等座75折
    note: '学生票每年可享受4次家庭至院校(实习地点)之间的优惠，普速硬座半价，高铁/动车二等座75折'
  }
}

export default transportData
