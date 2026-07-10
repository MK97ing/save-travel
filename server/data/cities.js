// 热门目的地城市数据 - 基于真实文旅公开信息
export const cities = [
  {
    id: 'hangzhou',
    name: '杭州',
    province: '浙江',
    tagline: '人间天堂，西湖胜景',
    description: '免费西湖、宋韵文化、江南水乡',
    image: 'https://picsum.photos/seed/hangzhou-westlake/800/500',
    budgetLevel: 2, // 1-5，1最省钱
    studentFriendly: 95, // 学生友好度评分
    freeAttractions: ['西湖', '河坊街', '南宋御街', '京杭大运河', '龙井村'],
    transportHubs: ['杭州站', '杭州东站', '杭州西站'],
    avgDailyCost: { min: 80, max: 150 }
  },
  {
    id: 'nanjing',
    name: '南京',
    province: '江苏',
    tagline: '六朝古都，梧桐深处',
    description: '历史厚重、钟山风景区、众多免费景点',
    image: 'https://picsum.photos/seed/nanjing-xuanwuhu/800/500',
    budgetLevel: 1,
    studentFriendly: 98,
    freeAttractions: ['中山陵', '玄武湖', '夫子庙', '老门东', '南京博物院(免费需预约)', '雨花台', '紫金山'],
    transportHubs: ['南京站', '南京南站'],
    avgDailyCost: { min: 70, max: 130 }
  },
  {
    id: 'wuhan',
    name: '武汉',
    province: '湖北',
    tagline: '江城烟火，过早之都',
    description: '东湖美景、黄鹤楼、户部巷小吃',
    image: 'https://picsum.photos/seed/wuhan-donghu/800/500',
    budgetLevel: 1,
    studentFriendly: 96,
    freeAttractions: ['东湖绿道', '湖北省博物馆(免费需预约)', '汉口江滩', '昙华林', '武汉大学(需预约)', '黎黄陂路'],
    transportHubs: ['武汉站', '汉口站', '武昌站'],
    avgDailyCost: { min: 65, max: 120 }
  },
  {
    id: 'changsha',
    name: '长沙',
    province: '湖南',
    tagline: '星城烟火，快乐之都',
    description: '橘子洲头、岳麓山、湘菜美食',
    image: 'https://picsum.photos/seed/changsha-juzizhou/800/500',
    budgetLevel: 1,
    studentFriendly: 94,
    freeAttractions: ['橘子洲', '岳麓山', '岳麓书院(学生票)', '湖南省博物馆(免费需预约)', '太平街', '坡子街', 'IFS国金中心'],
    transportHubs: ['长沙站', '长沙南站'],
    avgDailyCost: { min: 70, max: 140 }
  },
  {
    id: 'chengdu',
    name: '成都',
    province: '四川',
    tagline: '天府之国，慢生活',
    description: '熊猫基地、宽窄巷子、美食天堂',
    image: 'https://picsum.photos/seed/chengdu-kuanzhai/800/500',
    budgetLevel: 2,
    studentFriendly: 92,
    freeAttractions: ['锦里', '宽窄巷子', '春熙路', '太古里', '东郊记忆', '人民公园', '浣花溪公园'],
    transportHubs: ['成都站', '成都东站', '成都南站'],
    avgDailyCost: { min: 75, max: 145 }
  },
  {
    id: 'chongqing',
    name: '重庆',
    province: '重庆',
    tagline: '8D魔幻，山城雾都',
    description: '洪崖洞、解放碑、火锅之都',
    image: 'https://picsum.photos/seed/chongqing-hongyadong/800/500',
    budgetLevel: 2,
    studentFriendly: 90,
    freeAttractions: ['洪崖洞', '解放碑', '朝天门', '磁器口', '李子坝轻轨', '鹅岭二厂', '山城步道', '南滨路'],
    transportHubs: ['重庆北站', '重庆西站', '重庆站'],
    avgDailyCost: { min: 70, max: 135 }
  },
  {
    id: 'xian',
    name: '西安',
    province: '陕西',
    tagline: '千年古都，长安遗梦',
    description: '兵马俑、古城墙、回民街美食',
    image: 'https://picsum.photos/seed/xian-dayanta/800/500',
    budgetLevel: 2,
    studentFriendly: 88,
    freeAttractions: ['大唐不夜城', '大雁塔北广场', '陕西历史博物馆(免费需预约)', '回民街', '永兴坊', '曲江池遗址公园'],
    transportHubs: ['西安站', '西安北站'],
    avgDailyCost: { min: 80, max: 160 }
  },
  {
    id: 'xiamen',
    name: '厦门',
    province: '福建',
    tagline: '海上花园，文艺小岛',
    description: '鼓浪屿、环岛路、闽南风情',
    image: 'https://picsum.photos/seed/xiamen-gulangyu/800/500',
    budgetLevel: 3,
    studentFriendly: 85,
    freeAttractions: ['环岛路', '曾厝垵', '厦门大学(需预约)', '沙坡尾', '中山路步行街', '南普陀寺'],
    transportHubs: ['厦门站', '厦门北站'],
    avgDailyCost: { min: 90, max: 180 }
  },
  {
    id: 'qingdao',
    name: '青岛',
    province: '山东',
    tagline: '红瓦绿树，碧海蓝天',
    description: '海滨城市、德式建筑、啤酒海鲜',
    image: 'https://picsum.photos/seed/qingdao-zhanqiao/800/500',
    budgetLevel: 2,
    studentFriendly: 89,
    freeAttractions: ['栈桥', '八大关', '五四广场', '奥帆中心', '小鱼山公园(学生票)', '信号山公园(学生票)', '金沙滩'],
    transportHubs: ['青岛站', '青岛北站'],
    avgDailyCost: { min: 85, max: 165 }
  },
  {
    id: 'suzhou',
    name: '苏州',
    province: '江苏',
    tagline: '园林之城，江南水乡',
    description: '古典园林、平江路、古镇风情',
    image: 'https://picsum.photos/seed/suzhou-zhuozhengyuan/800/500',
    budgetLevel: 2,
    studentFriendly: 91,
    freeAttractions: ['平江路', '山塘街', '苏州博物馆(免费需预约)', '金鸡湖', '独墅湖', '观前街'],
    transportHubs: ['苏州站', '苏州北站'],
    avgDailyCost: { min: 80, max: 150 }
  }
]

export default cities
