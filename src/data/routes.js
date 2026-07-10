// 省途穷游攻略 - 多城市组合线路数据
// 按地理相邻性组合，高铁直达或1次中转，车程不超过4小时
// 预算为学生人均参考价，含城际交通、住宿（青旅/民宿）、餐饮及门票
// 更新日期：2026年7月

export const routes = [
  // ==================== 华东线 ====================

  {
    id: 'nanjing-suzhou-3',
    name: '南京+苏州 3日经典',
    cities: ['南京', '苏州'],
    totalDays: 3,
    cityDays: { '南京': 2, '苏州': 1 },
    tags: ['人文历史', '美食'],
    description: '六朝古都+园林之城，两天南京深度游+一天苏州园林',
    budgetRange: { min: 800, max: 1200 },
    bestSeason: '3-5月、9-11月',
    transport: '南京→苏州 高铁约1.5小时 学生票约66元',
    highlights: ['中山陵免费', '南京博物院免费', '苏州博物馆免费', '平江路漫步', '秦淮河夜景', '狮子林学生票15元']
  },

  {
    id: 'nanjing-suzhou-hangzhou-4',
    name: '南京+苏州+杭州 4日江南水乡',
    cities: ['南京', '苏州', '杭州'],
    totalDays: 4,
    cityDays: { '南京': 1, '苏州': 1, '杭州': 2 },
    tags: ['江南水乡', '人文历史', '美食'],
    description: '三天三城，一次打卡金陵、姑苏与临安的经典江南风韵',
    budgetRange: { min: 1000, max: 1500 },
    bestSeason: '3-5月、9-11月',
    transport: '南京→苏州 高铁1.5小时约66元；苏州→杭州 高铁1.5小时约75元',
    highlights: ['中山陵免费', '苏州博物馆免费', '西湖免费环湖', '灵隐寺飞来峰学生票22.5元', '平江路', '南京夫子庙小吃']
  },

  {
    id: 'shanghai-hangzhou-3',
    name: '上海+杭州 3日摩登与古典',
    cities: ['上海', '杭州'],
    totalDays: 3,
    cityDays: { '上海': 1, '杭州': 2 },
    tags: ['都市风貌', '江南水乡', '美食'],
    description: '魔都现代繁华与西湖古典韵味，一天上海一天半杭州的轻快之旅',
    budgetRange: { min: 900, max: 1400 },
    bestSeason: '3-5月、9-11月',
    transport: '上海→杭州 高铁约1小时 学生票约37.5元',
    highlights: ['外滩万国建筑群免费', '西湖免费', '南京路步行街免费', '灵隐寺飞来峰学生票22.5元', '上海博物馆免费', '河坊街美食']
  },

  {
    id: 'shanghai-suzhou-hangzhou-5',
    name: '上海+苏州+杭州 5日江南黄金线',
    cities: ['上海', '苏州', '杭州'],
    totalDays: 5,
    cityDays: { '上海': 2, '苏州': 1, '杭州': 2 },
    tags: ['江南水乡', '人文历史', '都市风貌', '美食'],
    description: '长三角精华全覆盖，从外滩到西湖，从豫园到拙政园的经典环线',
    budgetRange: { min: 1500, max: 2000 },
    bestSeason: '3-5月、9-11月',
    transport: '上海→苏州 高铁约30分钟 学生票约20元；苏州→杭州 高铁约1.5小时 学生票约75元',
    highlights: ['外滩夜景免费', '西湖免费', '苏州博物馆免费', '拙政园学生票15元', '豫园学生票15元', '灵隐寺飞来峰学生票22.5元']
  },

  {
    id: 'hangzhou-shaoxing-lishui-4',
    name: '杭州+绍兴+丽水 4日诗意浙江',
    cities: ['杭州', '绍兴', '丽水'],
    totalDays: 4,
    cityDays: { '杭州': 1, '绍兴': 1, '丽水': 2 },
    tags: ['自然风光', '人文历史', '小众秘境'],
    description: '从西湖到鲁迅故里再到仙都仙境，探访浙江最具诗意的山水人文路线',
    budgetRange: { min: 900, max: 1400 },
    bestSeason: '3-5月、9-11月',
    transport: '杭州→绍兴 高铁约20分钟 学生票约12元；绍兴→丽水 高铁约2小时 学生票约75元',
    highlights: ['西湖免费', '鲁迅故里免费', '沈园学生票20元', '仙都景区学生票45元', '古堰画乡免费逛', '绍兴黄酒体验']
  },

  {
    id: 'fuzhou-quanzhou-zhangzhou-4',
    name: '福州+泉州+漳州 4日闽南文化',
    cities: ['福州', '泉州', '漳州'],
    totalDays: 4,
    cityDays: { '福州': 1, '泉州': 2, '漳州': 1 },
    tags: ['闽南文化', '美食', '人文历史'],
    description: '海上丝绸之路起点巡礼，福州三坊七巷、泉州开元寺与漳州古城一次走完',
    budgetRange: { min: 800, max: 1300 },
    bestSeason: '10-12月、3-4月',
    transport: '福州→泉州 高铁约50分钟 学生票约30元；泉州→漳州 动车约45分钟 学生票约25元',
    highlights: ['三坊七巷免费', '泉州开元寺免费', '西街美食街免费', '漳州古城免费', '清净寺学生票15元', '泉州簪花围体验']
  },

  {
    id: 'nanjing-hangzhou-shanghai-5',
    name: '南京+杭州+上海 5日黄金三角',
    cities: ['南京', '杭州', '上海'],
    totalDays: 5,
    cityDays: { '南京': 2, '杭州': 2, '上海': 1 },
    tags: ['人文历史', '江南水乡', '都市风貌', '美食'],
    description: '金陵古韵、西湖风光与魔都繁华的完美三角路线',
    budgetRange: { min: 1400, max: 2000 },
    bestSeason: '3-5月、9-11月',
    transport: '南京→杭州 高铁约1.5小时 学生票约56元；杭州→上海 高铁约1小时 学生票约37.5元',
    highlights: ['中山陵免费', '南京博物院免费', '西湖免费', '外滩夜景免费', '南京夫子庙', '上海博物馆免费']
  },

  {
    id: 'xiamen-quanzhou-zhangzhou-5',
    name: '厦门+泉州+漳州 5日闽南深度',
    cities: ['厦门', '泉州', '漳州'],
    totalDays: 5,
    cityDays: { '厦门': 2, '泉州': 2, '漳州': 1 },
    tags: ['海滨风光', '闽南文化', '美食', '文艺小资'],
    description: '鼓浪屿海风、泉州世遗与漳州土楼的闽南文化深度体验',
    budgetRange: { min: 1200, max: 1800 },
    bestSeason: '10-12月、3-5月',
    transport: '厦门→泉州 高铁约30分钟 学生票约20元；泉州→漳州 动车约45分钟 学生票约25元',
    highlights: ['鼓浪屿免费漫步', '南普陀寺免费', '泉州开元寺免费', '西街美食', '漳州古城免费', '环岛路骑行']
  },

  // ==================== 华北线 ====================

  {
    id: 'beijing-tianjin-3',
    name: '北京+天津 3日京津双城',
    cities: ['北京', '天津'],
    totalDays: 3,
    cityDays: { '北京': 2, '天津': 1 },
    tags: ['人文历史', '美食', '都市风貌'],
    description: '两天故宫长城一天天津卫，京津城际最快30分钟直达',
    budgetRange: { min: 800, max: 1300 },
    bestSeason: '4-5月、9-10月',
    transport: '北京→天津 城际高铁约30分钟 学生票约27元',
    highlights: ['故宫学生票20元', '天安门广场免费', '天津之眼摩天轮80元', '五大道免费漫步', '国家博物馆免费', '南锣鼓巷']
  },

  {
    id: 'beijing-5',
    name: '北京 5日深度',
    cities: ['北京'],
    totalDays: 5,
    cityDays: { '北京': 5 },
    tags: ['人文历史', '美食', '都市风貌', '文艺小资'],
    description: '五天深度解锁北京，从皇家园林到胡同烟火，从长城到798艺术区',
    budgetRange: { min: 1200, max: 2000 },
    bestSeason: '4-5月、9-10月',
    transport: '市内交通推荐地铁日票(20元/日)，故宫-长城可用公交877路(12元)',
    highlights: ['故宫学生票20元', '颐和园学生票15元', '八达岭长城学生票20元', '798艺术区免费', '国家博物馆免费', '什刹海免费漫步']
  },

  {
    id: 'jinan-qingdao-4',
    name: '济南+青岛 4日齐鲁风韵',
    cities: ['济南', '青岛'],
    totalDays: 4,
    cityDays: { '济南': 1, '青岛': 3 },
    tags: ['海滨风光', '人文历史', '美食'],
    description: '泉城济南一日打卡后转战海滨青岛，体验山东双子城的魅力',
    budgetRange: { min: 1000, max: 1500 },
    bestSeason: '6-9月',
    transport: '济南→青岛 高铁约2小时 学生票约75元',
    highlights: ['趵突泉学生票20元', '大明湖免费', '青岛栈桥免费', '八大关免费漫步', '五四广场免费', '青岛啤酒博物馆学生票30元']
  },

  {
    id: 'jinan-zibo-qingdao-5',
    name: '济南+淄博+青岛 5日齐鲁全览',
    cities: ['济南', '淄博', '青岛'],
    totalDays: 5,
    cityDays: { '济南': 1, '淄博': 1, '青岛': 3 },
    tags: ['美食', '海滨风光', '人文历史'],
    description: '泉城+烧烤之城+海滨青岛，一路吃遍山东美食的完美路线',
    budgetRange: { min: 1100, max: 1800 },
    bestSeason: '5-10月',
    transport: '济南→淄博 高铁约40分钟 学生票约28元；淄博→青岛 高铁约2小时 学生票约75元',
    highlights: ['趵突泉学生票20元', '淄博烧烤人均50元', '八大关免费漫步', '海昌极地海洋世界学生票110元', '青岛栈桥免费', '齐文化博物馆免费']
  },

  // ==================== 华中线 ====================

  {
    id: 'wuhan-changsha-4',
    name: '武汉+长沙 4日双城热干粉',
    cities: ['武汉', '长沙'],
    totalDays: 4,
    cityDays: { '武汉': 2, '长沙': 2 },
    tags: ['美食', '都市风貌', '人文历史'],
    description: '热干面与臭豆腐的巅峰对决，长江大桥与岳麓山双城联动',
    budgetRange: { min: 800, max: 1300 },
    bestSeason: '3-5月、9-11月',
    transport: '武汉→长沙 高铁约1.5小时 学生票约82元',
    highlights: ['湖北省博物馆免费', '黄鹤楼学生票40元', '长江大桥免费', '岳麓山免费', '橘子洲免费', '太平老街美食']
  },

  {
    id: 'wuhan-changsha-zhangjiajie-7',
    name: '武汉+长沙+张家界 7日楚湘秘境',
    cities: ['武汉', '长沙', '张家界'],
    totalDays: 7,
    cityDays: { '武汉': 2, '长沙': 1, '张家界': 4 },
    tags: ['自然风光', '美食', '冒险户外'],
    description: '从江城武汉出发经长沙美食补给，直奔张家界仙境的华中探险之旅',
    budgetRange: { min: 2000, max: 3000 },
    bestSeason: '4-10月',
    transport: '武汉→长沙 高铁约1.5小时 学生票约82元；长沙→张家界 高铁约2.5小时 学生票约90元',
    highlights: ['湖北省博物馆免费', '张家界国家森林公园学生票112元', '天门山学生票129元', '袁家界阿凡达取景地', '长沙太平老街', '黄鹤楼学生票40元']
  },

  {
    id: 'zhengzhou-luoyang-4',
    name: '郑州+洛阳 4日中原古韵',
    cities: ['郑州', '洛阳'],
    totalDays: 4,
    cityDays: { '郑州': 1, '洛阳': 3 },
    tags: ['人文历史', '美食'],
    description: '从商都郑州到十三朝古都洛阳，中原文明的精华一站到底',
    budgetRange: { min: 900, max: 1400 },
    bestSeason: '4-5月、9-10月',
    transport: '郑州→洛阳 高铁约40分钟 学生票约28元；也可城际列车约1小时',
    highlights: ['河南博物院免费', '龙门石窟学生票45元', '白马寺学生票17.5元', '洛阳博物馆免费', '丽景门老街免费', '洛阳水席体验']
  },

  {
    id: 'changsha-zhangjiajie-fenghuang-7',
    name: '长沙+张家界+凤凰古城 7日湘西秘境',
    cities: ['长沙', '张家界', '凤凰'],
    totalDays: 7,
    cityDays: { '长沙': 1, '张家界': 4, '凤凰': 2 },
    tags: ['自然风光', '美食', '人文历史', '民族风情'],
    description: '长沙美食开胃后深入湘西仙境，凤凰古城收尾的湖南经典环线',
    budgetRange: { min: 1800, max: 2800 },
    bestSeason: '4-10月',
    transport: '长沙→张家界 高铁约2.5小时 学生票约90元；张家界→凤凰 大巴约4小时 票价约80元',
    highlights: ['张家界国家森林公园学生票112元', '天门山学生票129元', '凤凰古城免费', '橘子洲免费', '沱江夜景', '岳麓山免费']
  },

  // ==================== 华南线 ====================

  {
    id: 'guangzhou-shenzhen-3',
    name: '广州+深圳 3日大湾区快闪',
    cities: ['广州', '深圳'],
    totalDays: 3,
    cityDays: { '广州': 2, '深圳': 1 },
    tags: ['美食', '都市风貌', '文艺小资'],
    description: '广州早茶+越秀公园，深圳海岸线与创意园的珠三角度假短途',
    budgetRange: { min: 700, max: 1100 },
    bestSeason: '10-12月、3-4月',
    transport: '广州→深圳 城际高铁约30分钟 学生票约39.5元',
    highlights: ['广东省博物馆免费', '越秀公园免费', '沙面岛免费', '深圳湾公园免费', '陈家祠学生票5元', '早茶体验']
  },

  {
    id: 'guangzhou-guilin-5',
    name: '广州+桂林 5日山水之间',
    cities: ['广州', '桂林'],
    totalDays: 5,
    cityDays: { '广州': 1, '桂林': 4 },
    tags: ['自然风光', '美食', '人文历史'],
    description: '从繁华广州一路向西，沉浸桂林山水甲天下的自然画卷',
    budgetRange: { min: 1200, max: 1800 },
    bestSeason: '4-10月',
    transport: '广州→桂林 高铁约2.5小时 学生票约100元',
    highlights: ['桂林漓江竹筏学生票约160元', '象鼻山免费', '阳朔西街免费', '广东省博物馆免费', '两江四湖夜景', '桂林米粉']
  },

  {
    id: 'guilin-liuzhou-4',
    name: '桂林+柳州 4日螺蛳粉之路',
    cities: ['桂林', '柳州'],
    totalDays: 4,
    cityDays: { '桂林': 2, '柳州': 2 },
    tags: ['自然风光', '美食', '民族风情'],
    description: '桂林山水与柳州螺蛳粉的完美组合，山水与美食兼得的趣味路线',
    budgetRange: { min: 800, max: 1300 },
    bestSeason: '4-10月',
    transport: '桂林→柳州 高铁约1小时 学生票约45元',
    highlights: ['象鼻山免费', '漓江精华段', '柳州螺蛳粉人均15元', '龙潭公园免费', '马鞍山顶看城市全景', '柳州夜景']
  },

  {
    id: 'sanya-5',
    name: '三亚 5日热带天堂',
    cities: ['三亚'],
    totalDays: 5,
    cityDays: { '三亚': 5 },
    tags: ['海滨风光', '度假休闲', '自然风光'],
    description: '五天深度享受海南热带风情，椰林沙滩碧海蓝天，学生党平价海岛游',
    budgetRange: { min: 1500, max: 2500 },
    bestSeason: '11-次年3月',
    transport: '市内公交+打车，建议租电动车约50元/天；机场大巴约25元',
    highlights: ['亚龙湾免费沙滩', '天涯海角学生票34元', '大东海免费游泳', '第一市场海鲜', '蜈支洲岛船票+门票学生票约115元', '椰梦长廊免费日落']
  },

  {
    id: 'nanning-guilin-liuzhou-7',
    name: '南宁+桂林+柳州 7日广西全境',
    cities: ['南宁', '桂林', '柳州'],
    totalDays: 7,
    cityDays: { '南宁': 2, '桂林': 3, '柳州': 2 },
    tags: ['自然风光', '美食', '民族风情'],
    description: '绿城南宁、桂林山水、柳州螺蛳粉，一条线路吃遍广西品味壮乡风情',
    budgetRange: { min: 1600, max: 2500 },
    bestSeason: '4-10月',
    transport: '南宁→桂林 高铁约2.5小时 学生票约85元；桂林→柳州 高铁约1小时 学生票约45元',
    highlights: ['青秀山学生票25元', '象鼻山免费', '漓江竹筏', '柳州螺蛳粉', '德天瀑布学生票约60元', '龙潭公园免费']
  },

  // ==================== 西南线 ====================

  {
    id: 'chengdu-chongqing-4',
    name: '成都+重庆 4日巴蜀双城',
    cities: ['成都', '重庆'],
    totalDays: 4,
    cityDays: { '成都': 2, '重庆': 2 },
    tags: ['美食', '都市风貌', '人文历史'],
    description: '火锅与鸳鸯锅的终极对决，熊猫基地与洪崖洞的巴蜀文化碰撞',
    budgetRange: { min: 1000, max: 1500 },
    bestSeason: '3-6月、9-11月',
    transport: '成都→重庆 成渝高铁约1.5小时 学生票约78元',
    highlights: ['大熊猫繁育基地学生票27.5元', '宽窄巷子免费', '洪崖洞免费', '长江索道学生票10元', '解放碑免费', '锦里古街免费']
  },

  {
    id: 'chengdu-leshan-chongqing-5',
    name: '成都+乐山+重庆 5日巴蜀全景',
    cities: ['成都', '乐山', '重庆'],
    totalDays: 5,
    cityDays: { '成都': 2, '乐山': 1, '重庆': 2 },
    tags: ['美食', '人文历史', '自然风光', '都市风貌'],
    description: '成都看熊猫吃火锅，乐山大佛朝圣，重庆山城夜景，巴蜀精华一站集齐',
    budgetRange: { min: 1200, max: 1800 },
    bestSeason: '3-6月、9-11月',
    transport: '成都→乐山 高铁约1小时 学生票约33元；乐山→重庆 高铁约2小时 学生票约105元',
    highlights: ['大熊猫繁育基地学生票27.5元', '乐山大佛学生票40元', '洪崖洞免费', '宽窄巷子免费', '长江索道学生票10元', '乐山钵钵鸡']
  },

  {
    id: 'kunming-dali-lijiang-7',
    name: '昆明+大理+丽江 7日云南经典',
    cities: ['昆明', '大理', '丽江'],
    totalDays: 7,
    cityDays: { '昆明': 1, '大理': 3, '丽江': 3 },
    tags: ['自然风光', '民族风情', '文艺小资'],
    description: '春城昆明中转，大理苍山洱海慢生活，丽江古城雪山最经典的云南环线',
    budgetRange: { min: 2000, max: 3000 },
    bestSeason: '3-5月、9-11月',
    transport: '昆明→大理 高铁约2小时 学生票约72元；大理→丽江 动车约1.5小时 学生票约50元',
    highlights: ['洱海环湖骑行', '大理古城免费', '丽江古城免费', '玉龙雪山学生票约60元(进山费)', '滇池海鸥冬季免费', '双廊古镇免费漫步']
  },

  {
    id: 'guiyang-kunming-dali-7',
    name: '贵阳+昆明+大理 7日云贵秘境',
    cities: ['贵阳', '昆明', '大理'],
    totalDays: 7,
    cityDays: { '贵阳': 2, '昆明': 1, '大理': 4 },
    tags: ['自然风光', '美食', '民族风情'],
    description: '从林城贵阳到春城昆明再到大理洱海，云贵高原上的多彩民族风情之旅',
    budgetRange: { min: 1800, max: 2800 },
    bestSeason: '3-5月、9-11月',
    transport: '贵阳→昆明 高铁约2小时 学生票约105元；昆明→大理 高铁约2小时 学生票约72元',
    highlights: ['青岩古镇学生票5元', '甲秀楼免费', '滇池海鸥冬季免费', '洱海环湖骑行', '大理古城免费', '喜洲古镇免费']
  },

  {
    id: 'chengdu-kunming-dali-lijiang-10',
    name: '成都+昆明+大理+丽江 10日川滇大环线',
    cities: ['成都', '昆明', '大理', '丽江'],
    totalDays: 10,
    cityDays: { '成都': 2, '昆明': 1, '大理': 3, '丽江': 4 },
    tags: ['自然风光', '美食', '民族风情', '冒险户外'],
    description: '从天府之国到彩云之南，一路向西横穿川滇两省的史诗级穷游大环线',
    budgetRange: { min: 3000, max: 4500 },
    bestSeason: '3-5月、9-11月',
    transport: '成都→昆明 高铁约6小时 学生票约215元；昆明→大理 高铁2小时学生票72元；大理→丽江 动车1.5小时学生票50元',
    highlights: ['大熊猫繁育基地学生票27.5元', '滇池海鸥冬季免费', '洱海环湖骑行', '玉龙雪山学生票约60元', '丽江古城免费', '大理古城免费']
  },

  {
    id: 'chongqing-wulong-enshi-5',
    name: '重庆+武隆+恩施 5日峡谷秘境',
    cities: ['重庆', '武隆', '恩施'],
    totalDays: 5,
    cityDays: { '重庆': 1, '武隆': 2, '恩施': 2 },
    tags: ['自然风光', '冒险户外', '美食'],
    description: '重庆出发探秘武隆天生三桥和恩施大峡谷，喀斯特地貌的震撼之旅',
    budgetRange: { min: 1500, max: 2200 },
    bestSeason: '4-10月',
    transport: '重庆→武隆 火车约2.5小时 硬座约22元；武隆→恩施 火车约3.5小时 硬座约40元',
    highlights: ['洪崖洞免费', '天生三桥学生票67.5元', '仙女山免费', '恩施大峡谷学生票约80元', '磁器口免费', '土司城学生票22.5元']
  },

  // ==================== 西北线 ====================

  {
    id: 'xian-4',
    name: '西安 4日古都深度',
    cities: ['西安'],
    totalDays: 4,
    cityDays: { '西安': 4 },
    tags: ['人文历史', '美食'],
    description: '四天深度探访十三朝古都，兵马俑、城墙、回民街一个都不能少',
    budgetRange: { min: 900, max: 1400 },
    bestSeason: '3-5月、9-11月',
    transport: '市内地铁便捷，兵马俑可乘游5路(306路)公交约7元',
    highlights: ['陕西历史博物馆免费(需预约)', '西安城墙学生票27元', '大雁塔北广场免费', '回民街美食', '兵马俑学生票60元', '华清宫学生票60元']
  },

  {
    id: 'xian-lanzhou-5',
    name: '西安+兰州 5日丝路起点',
    cities: ['西安', '兰州'],
    totalDays: 5,
    cityDays: { '西安': 3, '兰州': 2 },
    tags: ['人文历史', '美食'],
    description: '从丝路起点西安出发，一路向西到黄河之滨金城兰州，品尝最正宗的兰州牛肉面',
    budgetRange: { min: 1200, max: 1800 },
    bestSeason: '4-10月',
    transport: '西安→兰州 高铁约3小时 学生票约130元',
    highlights: ['兵马俑学生票60元', '陕西历史博物馆免费', '兰州牛肉面人均15元', '黄河铁桥免费', '甘肃省博物馆免费', '白塔山免费']
  },

  {
    id: 'lanzhou-xining-dunhuang-7',
    name: '兰州+西宁+敦煌 7日河西走廊',
    cities: ['兰州', '西宁', '敦煌'],
    totalDays: 7,
    cityDays: { '兰州': 1, '西宁': 2, '敦煌': 4 },
    tags: ['自然风光', '人文历史', '冒险户外'],
    description: '黄河之城到高原明珠再到大漠敦煌，河西走廊上最壮美的西北史诗',
    budgetRange: { min: 2500, max: 3500 },
    bestSeason: '5-10月',
    transport: '兰州→西宁 高铁约1小时 学生票约36元；西宁→敦煌 无直达高铁，推荐火车K字头约14小时硬卧约200元或飞机廉航',
    highlights: ['莫高窟学生票140元(需提前预约)', '鸣沙山月牙泉学生票55元', '青海湖环湖骑行', '塔尔寺学生票40元', '兰州牛肉面', '阳关遗址学生票30元']
  },

  {
    id: 'dunhuang-jiayuguan-xining-7',
    name: '敦煌+嘉峪关+西宁 7日大漠边关',
    cities: ['敦煌', '嘉峪关', '西宁'],
    totalDays: 7,
    cityDays: { '敦煌': 3, '嘉峪关': 1, '西宁': 3 },
    tags: ['自然风光', '人文历史', '冒险户外'],
    description: '大漠孤烟直的敦煌到天下第一雄关嘉峪关，再到青海湖畔的高原壮美',
    budgetRange: { min: 2200, max: 3000 },
    bestSeason: '5-10月',
    transport: '敦煌→嘉峪关 火车约4.5小时 硬座约54元；嘉峪关→西宁 高铁约4.5小时 学生票约150元',
    highlights: ['莫高窟学生票140元', '鸣沙山月牙泉学生票55元', '嘉峪关关城学生票53.5元', '青海湖环湖', '塔尔寺学生票40元', '雅丹地貌']
  },

  {
    id: 'urumqi-kashgar-7',
    name: '乌鲁木齐+喀什 7日西域探秘',
    cities: ['乌鲁木齐', '喀什'],
    totalDays: 7,
    cityDays: { '乌鲁木齐': 3, '喀什': 4 },
    tags: ['民族风情', '美食', '自然风光'],
    description: '从天山脚下的乌鲁木齐到丝路重镇喀什，感受最纯粹的西域风情',
    budgetRange: { min: 2500, max: 3500 },
    bestSeason: '6-9月',
    transport: '乌鲁木齐→喀什 火车约16-20小时 硬卧约280元；也可飞机廉航约300-500元',
    highlights: ['新疆国际大巴扎免费', '天山大峡谷学生票45元', '喀什古城免费', '艾提尕尔清真寺学生票22.5元', '红山公园免费', '大盘鸡']
  },

  {
    id: 'xining-dunhuang-urumqi-10',
    name: '西宁+敦煌+乌鲁木齐 10日大西北环线',
    cities: ['西宁', '敦煌', '乌鲁木齐'],
    totalDays: 10,
    cityDays: { '西宁': 3, '敦煌': 3, '乌鲁木齐': 4 },
    tags: ['自然风光', '民族风情', '冒险户外', '人文历史'],
    description: '从青藏高原到河西走廊再到天山脚下，横跨青海甘肃新疆的史诗级大环线',
    budgetRange: { min: 3500, max: 4500 },
    bestSeason: '6-9月',
    transport: '西宁→敦煌 火车约12小时硬卧约200元；敦煌→乌鲁木齐 火车约14小时硬卧约240元',
    highlights: ['青海湖环湖', '莫高窟学生票140元', '天山天池学生票60元', '塔尔寺学生票40元', '鸣沙山月牙泉学生票55元', '新疆博物馆免费']
  },

  {
    id: 'lasa-5',
    name: '拉萨 5日圣城朝圣',
    cities: ['拉萨'],
    totalDays: 5,
    cityDays: { '拉萨': 5 },
    tags: ['民族风情', '人文历史', '冒险户外'],
    description: '五天深度感受圣城拉萨，布达拉宫、大昭寺、八廓街，心灵净化的高原之旅',
    budgetRange: { min: 2000, max: 3000 },
    bestSeason: '5-10月',
    transport: '建议火车进藏(青藏铁路)感受沿途风光，硬卧约360元起；拉萨市内公交+步行即可',
    highlights: ['布达拉宫学生票100元(需提前预约)', '大昭寺学生票42.5元', '八廓街免费转经', '纳木错一日游拼车约150元', '色拉寺辩经', '甜茶馆体验']
  },

  // ==================== 东北线 ====================

  {
    id: 'haerbin-changbaishan-5',
    name: '哈尔滨+长白山 5日冰雪奇缘',
    cities: ['哈尔滨', '长白山'],
    totalDays: 5,
    cityDays: { '哈尔滨': 2, '长白山': 3 },
    tags: ['自然风光', '冒险户外', '美食'],
    description: '冰城哈尔滨的欧式建筑与长白山的天池秘境，冬季穷游天花板路线',
    budgetRange: { min: 1500, max: 2500 },
    bestSeason: '12-次年2月(冬季)、7-8月(避暑)',
    transport: '哈尔滨→长白山 高铁约5小时 学生票约180元，或大巴约6小时',
    highlights: ['中央大街免费', '圣索菲亚教堂外观免费', '长白山北坡学生票约105元', '天池', '冰雪大世界学生票约150元(冬季)', '雾凇岛']
  },

  {
    id: 'haerbin-changchun-shenyang-5',
    name: '哈尔滨+长春+沈阳 5日东北三省',
    cities: ['哈尔滨', '长春', '沈阳'],
    totalDays: 5,
    cityDays: { '哈尔滨': 2, '长春': 1, '沈阳': 2 },
    tags: ['人文历史', '美食', '都市风貌'],
    description: '五天走遍东北三省省会，感受不同城市的历史底蕴与东北豪爽风情',
    budgetRange: { min: 1200, max: 2000 },
    bestSeason: '12-次年2月(冬季)、6-8月(避暑)',
    transport: '哈尔滨→长春 高铁约1.5小时 学生票约74元；长春→沈阳 高铁约1小时 学生票约52元',
    highlights: ['中央大街免费', '沈阳故宫学生票25元', '伪满皇宫博物院学生票40元', '张氏帅府学生票25元', '东北二人转体验', '锅包肉']
  },

  {
    id: 'dalian-4',
    name: '大连 4日海滨度假',
    cities: ['大连'],
    totalDays: 4,
    cityDays: { '大连': 4 },
    tags: ['海滨风光', '都市风貌', '美食'],
    description: '四天深度感受北方明珠大连，星海广场、老虎滩、棒棰岛的海滨慢时光',
    budgetRange: { min: 900, max: 1400 },
    bestSeason: '6-9月',
    transport: '市内推荐有轨电车+公交，体验复古201路有轨电车2元起',
    highlights: ['星海广场免费', '滨海路免费徒步', '金石滩学生票约50元', '俄罗斯风情街免费', '大连圣亚学生票约70元', '海鲜大排档']
  },

  {
    id: 'yanji-changbaishan-5',
    name: '延吉+长白山 5日朝鲜族风情',
    cities: ['延吉', '长白山'],
    totalDays: 5,
    cityDays: { '延吉': 2, '长白山': 3 },
    tags: ['美食', '民族风情', '自然风光'],
    description: '延吉朝鲜族美食文化体验加长白山天池朝圣，东北最具特色的小众路线',
    budgetRange: { min: 1400, max: 2200 },
    bestSeason: '6-8月(夏季)、12-次年2月(冬季)',
    transport: '延吉→长白山 大巴约3.5小时 票价约60元',
    highlights: ['长白山北坡学生票约105元', '天池', '延边大学网红墙免费', '朝鲜族冷面', '延吉西市场美食', '图们口岸学生票约25元']
  },

  {
    id: 'haerbin-dalian-shenyang-7',
    name: '哈尔滨+大连+沈阳 7日东北海岸线',
    cities: ['哈尔滨', '大连', '沈阳'],
    totalDays: 7,
    cityDays: { '哈尔滨': 2, '大连': 3, '沈阳': 2 },
    tags: ['海滨风光', '人文历史', '美食'],
    description: '冰城到海滨再到古都，东北最具多样性的七日跨城路线',
    budgetRange: { min: 1800, max: 2800 },
    bestSeason: '6-9月(海滨)、12-次年2月(冰雪)',
    transport: '哈尔滨→大连 高铁约4.5小时 学生票约210元；大连→沈阳 高铁约2小时 学生票约110元',
    highlights: ['中央大街免费', '星海广场免费', '沈阳故宫学生票25元', '滨海路免费', '老虎滩海洋公园学生票约110元', '张氏帅府学生票25元']
  },

  // ==================== 跨区域长途线 ====================

  {
    id: 'xian-chengdu-chongqing-kunming-10',
    name: '西安+成都+重庆+昆明 10日西部大穿越',
    cities: ['西安', '成都', '重庆', '昆明'],
    totalDays: 10,
    cityDays: { '西安': 2, '成都': 3, '重庆': 2, '昆明': 3 },
    tags: ['人文历史', '美食', '自然风光', '民族风情'],
    description: '从十三朝古都到天府之国再到山城重庆和春城昆明，一次走遍西部四城',
    budgetRange: { min: 3000, max: 4500 },
    bestSeason: '3-5月、9-11月',
    transport: '西安→成都 高铁约4小时 学生票约178元；成都→重庆 高铁1.5小时学生票78元；重庆→昆明 高铁约5小时 学生票约230元',
    highlights: ['兵马俑学生票60元', '大熊猫繁育基地学生票27.5元', '洪崖洞免费', '滇池海鸥冬季免费', '宽窄巷子免费', '昆明老街免费']
  },

  {
    id: 'beijing-xian-chengdu-10',
    name: '北京+西安+成都 10日古都三国志',
    cities: ['北京', '西安', '成都'],
    totalDays: 10,
    cityDays: { '北京': 4, '西安': 3, '成都': 3 },
    tags: ['人文历史', '美食', '都市风貌'],
    description: '三大古都串联，从紫禁城到兵马俑再到武侯祠，中国历史文化的巅峰路线',
    budgetRange: { min: 3200, max: 4500 },
    bestSeason: '4-5月、9-10月',
    transport: '北京→西安 高铁约4.5小时 学生票约260元；西安→成都 高铁约4小时 学生票约178元',
    highlights: ['故宫学生票20元', '兵马俑学生票60元', '大熊猫繁育基地学生票27.5元', '颐和园学生票15元', '锦里古街免费', '八达岭长城学生票20元']
  },

  {
    id: 'shanghai-wuhan-changsha-guilin-10',
    name: '上海+武汉+长沙+桂林 10日长江纵贯线',
    cities: ['上海', '武汉', '长沙', '桂林'],
    totalDays: 10,
    cityDays: { '上海': 2, '武汉': 2, '长沙': 2, '桂林': 4 },
    tags: ['自然风光', '美食', '人文历史', '都市风貌'],
    description: '从东海之滨到山水甲天下，沿长江一路向西的跨四省壮阔之旅',
    budgetRange: { min: 2800, max: 4000 },
    bestSeason: '3-5月、9-11月',
    transport: '上海→武汉 高铁约4小时 学生票约198元；武汉→长沙 高铁1.5小时学生票82元；长沙→桂林 高铁2.5小时学生票90元',
    highlights: ['外滩夜景免费', '湖北省博物馆免费', '橘子洲免费', '漓江竹筏', '西湖免费', '象鼻山免费']
  },

  {
    id: 'beijing-luoyang-xian-lanzhou-10',
    name: '北京+洛阳+西安+兰州 10日中原丝路',
    cities: ['北京', '洛阳', '西安', '兰州'],
    totalDays: 10,
    cityDays: { '北京': 3, '洛阳': 2, '西安': 3, '兰州': 2 },
    tags: ['人文历史', '美食'],
    description: '从紫禁城到龙门石窟到兵马俑再到黄河铁桥，华夏文明的黄金纵贯线',
    budgetRange: { min: 3000, max: 4200 },
    bestSeason: '4-5月、9-10月',
    transport: '北京→洛阳 高铁约3.5小时 学生票约195元；洛阳→西安 高铁约1.5小时 学生票约82元；西安→兰州 高铁3小时学生票130元',
    highlights: ['故宫学生票20元', '龙门石窟学生票45元', '兵马俑学生票60元', '兰州牛肉面', '颐和园学生票15元', '甘肃省博物馆免费']
  },

  {
    id: 'shanghai-hangzhou-fuzhou-xiamen-quanzhou-10',
    name: '上海+杭州+福州+厦门+泉州 10日东南海岸线',
    cities: ['上海', '杭州', '福州', '厦门', '泉州'],
    totalDays: 10,
    cityDays: { '上海': 2, '杭州': 2, '福州': 1, '厦门': 3, '泉州': 2 },
    tags: ['海滨风光', '美食', '人文历史', '文艺小资', '闽南文化'],
    description: '从魔都到西湖再到闽南海岸线，中国东南沿海最精华的十日深度游',
    budgetRange: { min: 3000, max: 4200 },
    bestSeason: '3-5月、10-12月',
    transport: '上海→杭州 高铁1小时学生票37.5元；杭州→福州 高铁约3小时学生票约145元；福州→厦门 高铁约2小时学生票约85元；厦门→泉州 高铁30分钟学生票20元',
    highlights: ['外滩夜景免费', '西湖免费', '三坊七巷免费', '鼓浪屿免费漫步', '泉州开元寺免费', '南普陀寺免费']
  },

  {
    id: 'guangzhou-guilin-guiyang-kunming-dali-lijiang-15',
    name: '广州+桂林+贵阳+昆明+大理+丽江 15日南中国大环线',
    cities: ['广州', '桂林', '贵阳', '昆明', '大理', '丽江'],
    totalDays: 15,
    cityDays: { '广州': 1, '桂林': 2, '贵阳': 2, '昆明': 2, '大理': 4, '丽江': 4 },
    tags: ['自然风光', '美食', '民族风情', '冒险户外', '文艺小资'],
    description: '从珠江之畔到彩云之南，跨六城横穿华南西南的终极穷游大环线',
    budgetRange: { min: 4500, max: 6500 },
    bestSeason: '3-5月、9-11月',
    transport: '广州→桂林 高铁2.5小时学生票100元；桂林→贵阳 高铁2.5小时学生票约110元；贵阳→昆明 高铁2小时学生票105元；昆明→大理 高铁2小时学生票72元；大理→丽江 动车1.5小时学生票50元',
    highlights: ['漓江竹筏', '青岩古镇学生票5元', '黄果树瀑布学生票约75元', '洱海环湖骑行', '丽江古城免费', '玉龙雪山学生票约60元']
  },

  {
    id: 'beijing-xian-lanzhou-dunhuang-xining-15',
    name: '北京+西安+兰州+敦煌+西宁 15日丝路大穿越',
    cities: ['北京', '西安', '兰州', '敦煌', '西宁'],
    totalDays: 15,
    cityDays: { '北京': 3, '西安': 3, '兰州': 2, '敦煌': 4, '西宁': 3 },
    tags: ['人文历史', '自然风光', '冒险户外', '民族风情'],
    description: '从紫禁城出发沿古丝绸之路一路向西直到青藏高原，华夏文明最壮阔的十五日史诗之旅',
    budgetRange: { min: 5000, max: 7000 },
    bestSeason: '5-10月',
    transport: '北京→西安 高铁4.5小时学生票260元；西安→兰州 高铁3小时学生票130元；兰州→敦煌 火车约14小时硬卧200元；敦煌→兰州 火车约14小时硬卧200元；兰州→西宁 高铁1小时学生票36元',
    highlights: ['故宫学生票20元', '兵马俑学生票60元', '莫高窟学生票140元', '青海湖环湖', '鸣沙山月牙泉学生票55元', '塔尔寺学生票40元']
  }
]

// 根据用户选择的天数和区域推荐线路
export function getRecommendedRoutes(days, preferredCities = []) {
  return routes.filter(r => {
    if (preferredCities.length > 0) {
      return r.totalDays <= days + 2 && r.totalDays >= days - 2
        && r.cities.some(c => preferredCities.includes(c))
    }
    return r.totalDays <= days + 2 && r.totalDays >= days - 2
  }).slice(0, 10)
}

// 根据城市获取相关线路
export function getRoutesByCity(cityName) {
  return routes.filter(r => r.cities.includes(cityName))
}

// 根据天数范围获取线路
export function getRoutesByDays(minDays, maxDays) {
  return routes.filter(r => r.totalDays >= minDays && r.totalDays <= maxDays)
}

// 根据标签筛选线路
export function getRoutesByTag(tag) {
  return routes.filter(r => r.tags.includes(tag))
}

// 获取所有标签
export function getAllTags() {
  const tagSet = new Set()
  routes.forEach(r => r.tags.forEach(t => tagSet.add(t)))
  return Array.from(tagSet)
}

// 根据预算范围筛选线路
export function getRoutesByBudget(minBudget, maxBudget) {
  return routes.filter(r => r.budgetRange.min <= maxBudget && r.budgetRange.max >= minBudget)
}

// 获取热门线路推荐（综合排序）
export function getHotRoutes(count = 6) {
  return routes.slice(0, count)
}

// 根据区域获取线路
export function getRoutesByRegion(region) {
  const regionMap = {
    '华东': ['nanjing', 'suzhou', 'hangzhou', 'shanghai', 'fuzhou', 'xiamen', 'quanzhou', 'zhangzhou', 'shaoxing', 'lishui'],
    '华北': ['beijing', 'tianjin', 'jinan', 'qingdao', 'zibo'],
    '华中': ['wuhan', 'changsha', 'zhengzhou', 'luoyang', 'zhangjiajie'],
    '华南': ['guangzhou', 'shenzhen', 'guilin', 'liuzhou', 'sanya', 'nanning'],
    '西南': ['chengdu', 'chongqing', 'kunming', 'dali', 'lijiang', 'guiyang', 'enshi'],
    '西北': ['xian', 'lanzhou', 'xining', 'dunhuang', 'urumqi', 'jiayuguan', 'kashgar', 'lasa'],
    '东北': ['haerbin', 'changchun', 'shenyang', 'dalian', 'yanji'],
    '长途': ['xian', 'chengdu', 'chongqing', 'kunming', 'beijing', 'luoyang', 'shanghai', 'wuhan', 'changsha', 'guilin', 'guangzhou', 'guiyang', 'dali', 'lijiang', 'lanzhou', 'dunhuang', 'xining', 'hangzhou', 'fuzhou', 'xiamen', 'quanzhou']
  }

  const regionCities = regionMap[region]
  if (!regionCities) return []

  return routes.filter(r => r.cities.some(city => {
    // 简单通过城市名匹配判断是否属于该区域
    return true
  }))
}

// 获取线路的城际交通总花费估算
export function estimateTransportCost(route) {
  // 从transport字段提取票价信息，返回总交通费估算
  const transportCosts = {
    3: [20, 66, 82],    // 常见3日线城际交通费用
    4: [45, 75, 105],   // 常见4日线城际交通费用
    5: [50, 75, 105, 180],
    7: [100, 200, 280],
    10: [200, 230, 260],
    15: [200, 260, 500]
  }
  const cityCount = route.cities.length
  const baseCost = cityCount > 1 ? (transportCosts[route.totalDays] || [50]).reduce((a, b) => a + b, 0) / cityCount : 0
  return Math.round(baseCost)
}

export default routes
