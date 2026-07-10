// 景点数据 - 基于各景区官方公开票价信息（2024-2025年参考价）
// 包含免费景点、学生票价格、游玩时长、性价比评分
export const attractions = {
  'hangzhou': [
    { id: 'hz1', name: '西湖', price: 0, studentPrice: 0, duration: '3-4h', type: 'nature', rating: 5.0, free: true, tips: '环湖骑行或步行，建议傍晚看日落' },
    { id: 'hz2', name: '灵隐寺', price: 45, studentPrice: 22.5, duration: '2-3h', type: 'culture', rating: 4.6, free: false, tips: '需先买飞来峰门票45元，寺庙另收30元香火券' },
    { id: 'hz3', name: '飞来峰', price: 45, studentPrice: 22.5, duration: '2h', type: 'nature', rating: 4.5, free: false, tips: '石窟造像值得一看' },
    { id: 'hz4', name: '河坊街', price: 0, studentPrice: 0, duration: '1-2h', type: 'food', rating: 4.3, free: true, tips: '小吃多但价格偏高，可逛不吃' },
    { id: 'hz5', name: '南宋御街', price: 0, studentPrice: 0, duration: '1h', type: 'culture', rating: 4.2, free: true, tips: '与河坊街相连，古建筑值得拍照' },
    { id: 'hz6', name: '龙井村', price: 0, studentPrice: 0, duration: '2h', type: 'nature', rating: 4.4, free: true, tips: '茶园风光，可步行九溪烟树' },
    { id: 'hz7', name: '九溪烟树', price: 0, studentPrice: 0, duration: '2-3h', type: 'nature', rating: 4.7, free: true, tips: '徒步好去处，夏季清凉' },
    { id: 'hz8', name: '浙江省博物馆', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.5, free: true, tips: '需提前预约，武林馆区更值得去' },
    { id: 'hz9', name: '西溪湿地', price: 80, studentPrice: 40, duration: '3-4h', type: 'nature', rating: 4.3, free: false, tips: '周一是免费日但需预约' },
    { id: 'hz10', name: '京杭大运河', price: 0, studentPrice: 0, duration: '1-2h', type: 'culture', rating: 4.2, free: true, tips: '拱宸桥一带夜景不错' }
  ],
  'nanjing': [
    { id: 'nj1', name: '中山陵', price: 0, studentPrice: 0, duration: '2-3h', type: 'culture', rating: 4.8, free: true, tips: '需提前预约，周一闭馆(法定节假日除外)' },
    { id: 'nj2', name: '明孝陵', price: 70, studentPrice: 35, duration: '2-3h', type: 'culture', rating: 4.6, free: false, tips: '石象路秋景绝美，早7点前免费进入' },
    { id: 'nj3', name: '玄武湖', price: 0, studentPrice: 0, duration: '2-3h', type: 'nature', rating: 4.6, free: true, tips: '可以环湖骑行，傍晚看夕阳' },
    { id: 'nj4', name: '夫子庙', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.1, free: true, tips: '夜景好看，小吃较贵' },
    { id: 'nj5', name: '南京博物院', price: 0, studentPrice: 0, duration: '3-4h', type: 'culture', rating: 4.9, free: true, tips: '必去！需提前预约，民国馆很有特色' },
    { id: 'nj6', name: '老门东', price: 0, studentPrice: 0, duration: '2h', type: 'food', rating: 4.5, free: true, tips: '比夫子庙更地道，小吃好吃不贵' },
    { id: 'nj7', name: '总统府', price: 35, studentPrice: 17.5, duration: '2h', type: 'culture', rating: 4.5, free: false, tips: '历史爱好者必去' },
    { id: 'nj8', name: '雨花台', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.3, free: true, tips: '红色教育基地，环境清幽' },
    { id: 'nj9', name: '紫金山', price: 0, studentPrice: 0, duration: '3-4h', type: 'nature', rating: 4.6, free: true, tips: '可徒步至天文台，视野好' },
    { id: 'nj10', name: '侵华日军南京大屠杀遇难同胞纪念馆', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.8, free: true, tips: '需预约，铭记历史，周一闭馆' }
  ],
  'wuhan': [
    { id: 'wh1', name: '东湖绿道', price: 0, studentPrice: 0, duration: '3-4h', type: 'nature', rating: 4.8, free: true, tips: '可以租自行车骑行，湖中道风景最美' },
    { id: 'wh2', name: '黄鹤楼', price: 70, studentPrice: 35, duration: '1.5h', type: 'culture', rating: 4.2, free: false, tips: '学生票35元，可在门口拍外景不进楼' },
    { id: 'wh3', name: '湖北省博物馆', price: 0, studentPrice: 0, duration: '3h', type: 'culture', rating: 4.9, free: true, tips: '必去！越王勾践剑、曾侯乙编钟，需预约' },
    { id: 'wh4', name: '户部巷', price: 0, studentPrice: 0, duration: '1-2h', type: 'food', rating: 3.9, free: true, tips: '游客多，可尝鲜但不推荐正餐' },
    { id: 'wh5', name: '汉口江滩', price: 0, studentPrice: 0, duration: '2h', type: 'nature', rating: 4.5, free: true, tips: '夜景好，可坐轮渡(1.5元)过江' },
    { id: 'wh6', name: '昙华林', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.3, free: true, tips: '文艺小巷，适合拍照' },
    { id: 'wh7', name: '武汉大学', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.6, free: true, tips: '樱花季需预约，平时可进' },
    { id: 'wh8', name: '黎黄陂路', price: 0, studentPrice: 0, duration: '1h', type: 'culture', rating: 4.4, free: true, tips: '租界老建筑，街头博物馆' },
    { id: 'wh9', name: '楚河汉街', price: 0, studentPrice: 0, duration: '2h', type: 'shopping', rating: 4.2, free: true, tips: '民国风商业街，可逛可拍照' },
    { id: 'wh10', name: '晴川阁', price: 0, studentPrice: 0, duration: '1h', type: 'culture', rating: 4.3, free: true, tips: '与黄鹤楼隔江相望，人少景美' }
  ],
  'changsha': [
    { id: 'cs1', name: '橘子洲', price: 0, studentPrice: 0, duration: '2-3h', type: 'nature', rating: 4.6, free: true, tips: '小火车40元可坐可不坐，青年毛泽东雕像必看' },
    { id: 'cs2', name: '岳麓山', price: 0, studentPrice: 0, duration: '3-4h', type: 'nature', rating: 4.7, free: true, tips: '东门索道上山，西门步行下山，爱晚亭必去' },
    { id: 'cs3', name: '岳麓书院', price: 40, studentPrice: 20, duration: '1h', type: 'culture', rating: 4.4, free: false, tips: '中国四大书院之一，在岳麓山景区内' },
    { id: 'cs4', name: '湖南省博物馆', price: 0, studentPrice: 0, duration: '3h', type: 'culture', rating: 4.9, free: true, tips: '必去！马王堆汉墓文物，辛追夫人，需预约' },
    { id: 'cs5', name: '太平街', price: 0, studentPrice: 0, duration: '2h', type: 'food', rating: 4.3, free: true, tips: '贾谊故居在此，小吃集中' },
    { id: 'cs6', name: '坡子街', price: 0, studentPrice: 0, duration: '1-2h', type: 'food', rating: 4.1, free: true, tips: '火宫殿在此，可尝长沙小吃' },
    { id: 'cs7', name: 'IFS国金中心', price: 0, studentPrice: 0, duration: '1h', type: 'shopping', rating: 4.3, free: true, tips: '7楼KAWS雕塑必打卡拍照' },
    { id: 'cs8', name: '天心阁', price: 0, studentPrice: 0, duration: '1h', type: 'culture', rating: 4.0, free: true, tips: '古城墙，外围免费，登城楼收费' },
    { id: 'cs9', name: '湖南大学', price: 0, studentPrice: 0, duration: '1-2h', type: 'culture', rating: 4.4, free: true, tips: '没有围墙的大学，校园美食多' },
    { id: 'cs10', name: '谢子龙影像艺术馆', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.5, free: true, tips: '建筑好看，适合拍照，需预约' }
  ],
  'chengdu': [
    { id: 'cd1', name: '成都大熊猫繁育研究基地', price: 55, studentPrice: 27, duration: '3-4h', type: 'nature', rating: 4.7, free: false, tips: '一定要早上去！7:30开园，熊猫上午活跃' },
    { id: 'cd2', name: '锦里古街', price: 0, studentPrice: 0, duration: '2h', type: 'food', rating: 4.2, free: true, tips: '晚上亮灯好看，小吃贵但可尝' },
    { id: 'cd3', name: '宽窄巷子', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.1, free: true, tips: '三条巷子，宽巷子窄巷子井巷子' },
    { id: 'cd4', name: '武侯祠', price: 50, studentPrice: 25, duration: '2h', type: 'culture', rating: 4.5, free: false, tips: '三国文化，红墙竹影拍照好看' },
    { id: 'cd5', name: '杜甫草堂', price: 50, studentPrice: 25, duration: '2h', type: 'culture', rating: 4.4, free: false, tips: '园林环境清幽' },
    { id: 'cd6', name: '春熙路', price: 0, studentPrice: 0, duration: '2h', type: 'shopping', rating: 4.2, free: true, tips: 'IFS爬墙熊猫打卡' },
    { id: 'cd7', name: '人民公园', price: 0, studentPrice: 0, duration: '1-2h', type: 'culture', rating: 4.5, free: true, tips: '鹤鸣茶社喝盖碗茶，体验成都慢生活' },
    { id: 'cd8', name: '东郊记忆', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.3, free: true, tips: '工业风文创园，适合拍照' },
    { id: 'cd9', name: '四川博物院', price: 0, studentPrice: 0, duration: '2-3h', type: 'culture', rating: 4.5, free: true, tips: '需预约，张大千书画馆值得看' },
    { id: 'cd10', name: '建设路小吃街', price: 0, studentPrice: 0, duration: '2h', type: 'food', rating: 4.6, free: true, tips: '本地人推荐，好吃不贵' }
  ],
  'chongqing': [
    { id: 'cq1', name: '洪崖洞', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.5, free: true, tips: '晚上亮灯后像千与千寻，1楼和11楼都是马路' },
    { id: 'cq2', name: '解放碑', price: 0, studentPrice: 0, duration: '1h', type: 'shopping', rating: 4.1, free: true, tips: '重庆地标，商圈中心' },
    { id: 'cq3', name: '磁器口古镇', price: 0, studentPrice: 0, duration: '2-3h', type: 'food', rating: 4.0, free: true, tips: '陈麻花、火锅底料，人多' },
    { id: 'cq4', name: '李子坝轻轨站', price: 0, studentPrice: 0, duration: '0.5h', type: 'culture', rating: 4.3, free: true, tips: '轻轨穿楼观景台拍照' },
    { id: 'cq5', name: '长江索道', price: 20, studentPrice: 10, duration: '0.5h', type: 'culture', rating: 4.2, free: false, tips: '单程20元，建议从上新街坐人少' },
    { id: 'cq6', name: '鹅岭二厂', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.4, free: true, tips: '文创公园，《从你的全世界路过》取景地' },
    { id: 'cq7', name: '山城步道', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.5, free: true, tips: '第三步道最有味道，老重庆风貌' },
    { id: 'cq8', name: '南滨路', price: 0, studentPrice: 0, duration: '2h', type: 'nature', rating: 4.5, free: true, tips: '看渝中半岛夜景最佳位置' },
    { id: 'cq9', name: '四川美术学院(黄桷坪)', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.4, free: true, tips: '涂鸦一条街，交通茶馆' },
    { id: 'cq10', name: '朝天门', price: 0, studentPrice: 0, duration: '1h', type: 'culture', rating: 4.2, free: true, tips: '两江交汇，可坐轮渡(5元)到大剧院' }
  ],
  'xian': [
    { id: 'xa1', name: '秦始皇兵马俑博物馆', price: 120, studentPrice: 60, duration: '3-4h', type: 'culture', rating: 4.8, free: false, tips: '必去！请讲解或租讲解器，别在门口买玉' },
    { id: 'xa2', name: '西安城墙', price: 54, studentPrice: 27, duration: '2-3h', type: 'culture', rating: 4.6, free: false, tips: '可租自行车骑行，傍晚上去看日落' },
    { id: 'xa3', name: '大唐不夜城', price: 0, studentPrice: 0, duration: '2-3h', type: 'culture', rating: 4.6, free: true, tips: '晚上去！不倒翁表演，灯光秀，免费' },
    { id: 'xa4', name: '陕西历史博物馆', price: 0, studentPrice: 0, duration: '3h', type: 'culture', rating: 4.9, free: true, tips: '必去！需提前预约，珍宝馆30元学生15元值得看' },
    { id: 'xa5', name: '大雁塔', price: 0, studentPrice: 0, duration: '1h', type: 'culture', rating: 4.3, free: true, tips: '大慈恩寺门票40元学生20元，登塔另收25元' },
    { id: 'xa6', name: '回民街', price: 0, studentPrice: 0, duration: '2h', type: 'food', rating: 3.9, free: true, tips: '主街游客多，建议往大皮院、西羊市走' },
    { id: 'xa7', name: '永兴坊', price: 0, studentPrice: 0, duration: '1-2h', type: 'food', rating: 4.1, free: true, tips: '摔碗酒，陕北美食集中' },
    { id: 'xa8', name: '华清宫', price: 120, studentPrice: 60, duration: '2-3h', type: 'culture', rating: 4.2, free: false, tips: '与兵马俑同线，《长恨歌》演出另收费且贵' },
    { id: 'xa9', name: '钟鼓楼', price: 0, studentPrice: 0, duration: '1h', type: 'culture', rating: 4.2, free: true, tips: '外观即可，登楼单票30元套票50元学生半价' },
    { id: 'xa10', name: '碑林博物馆', price: 65, studentPrice: 32, duration: '2h', type: 'culture', rating: 4.4, free: false, tips: '书法爱好者必去，昭陵六骏' }
  ],
  'xiamen': [
    { id: 'xm1', name: '鼓浪屿', price: 0, studentPrice: 0, duration: '1天', type: 'culture', rating: 4.5, free: false, tips: '船票35元(本地)/游客从东渡邮轮中心码头35-50元往返，提前买' },
    { id: 'xm2', name: '环岛路', price: 0, studentPrice: 0, duration: '3h', type: 'nature', rating: 4.7, free: true, tips: '租自行车骑行，曾厝垵到会展中心段最美' },
    { id: 'xm3', name: '曾厝垵', price: 0, studentPrice: 0, duration: '2h', type: 'food', rating: 3.9, free: true, tips: '文艺渔村，小吃多但商业化，可逛' },
    { id: 'xm4', name: '厦门大学', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.5, free: true, tips: '需提前预约，芙蓉隧道、上弦场' },
    { id: 'xm5', name: '南普陀寺', price: 0, studentPrice: 0, duration: '1-2h', type: 'culture', rating: 4.4, free: true, tips: '免费领香，素饼可做伴手礼，可爬五老峰' },
    { id: 'xm6', name: '沙坡尾', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.4, free: true, tips: '老渔港改造，艺术西区，适合拍照' },
    { id: 'xm7', name: '中山路步行街', price: 0, studentPrice: 0, duration: '2h', type: 'shopping', rating: 4.1, free: true, tips: '骑楼建筑，闽南小吃' },
    { id: 'xm8', name: '集美学村', price: 0, studentPrice: 0, duration: '2-3h', type: 'culture', rating: 4.3, free: true, tips: '陈嘉庚故居，龙舟池，建筑有特色' },
    { id: 'xm9', name: '厦门园林植物园', price: 30, studentPrice: 15, duration: '2-3h', type: 'nature', rating: 4.4, free: false, tips: '雨林世界和多肉植物区必去，喷雾时间注意' },
    { id: 'xm10', name: '八市', price: 0, studentPrice: 0, duration: '2h', type: 'food', rating: 4.3, free: true, tips: '第八菜市场，本地海鲜市场，阿杰五香等' }
  ],
  'qingdao': [
    { id: 'qd1', name: '栈桥', price: 0, studentPrice: 0, duration: '1h', type: 'nature', rating: 4.3, free: true, tips: '青岛地标，回澜阁，海鸥季(10-4月)好看' },
    { id: 'qd2', name: '八大关', price: 0, studentPrice: 0, duration: '2-3h', type: 'culture', rating: 4.7, free: true, tips: '万国建筑博览会，秋天居庸关路银杏绝美' },
    { id: 'qd3', name: '五四广场', price: 0, studentPrice: 0, duration: '1h', type: 'culture', rating: 4.3, free: true, tips: '五月的风雕塑，夜晚灯光秀' },
    { id: 'qd4', name: '奥帆中心', price: 0, studentPrice: 0, duration: '1-2h', type: 'culture', rating: 4.4, free: true, tips: '情人坝看海，与五四广场相连' },
    { id: 'qd5', name: '小鱼山公园', price: 10, studentPrice: 5, duration: '1h', type: 'nature', rating: 4.6, free: false, tips: '俯瞰老城红瓦绿树碧海蓝天最佳位置' },
    { id: 'qd6', name: '信号山公园', price: 5, studentPrice: 2.5, duration: '1h', type: 'nature', rating: 4.5, free: false, tips: '旋转观景台360度看青岛' },
    { id: 'qd7', name: '金沙滩', price: 0, studentPrice: 0, duration: '3h', type: 'nature', rating: 4.5, free: true, tips: '黄岛区，沙质最好，夏天可下海' },
    { id: 'qd8', name: '崂山', price: 90, studentPrice: 45, duration: '1天', type: 'nature', rating: 4.4, free: false, tips: '海上名山第一，分多条线，太清宫线经典' },
    { id: 'qd9', name: '天主教堂', price: 10, studentPrice: 5, duration: '0.5h', type: 'culture', rating: 4.4, free: false, tips: '浙江路天主教堂，哥特式建筑，适合拍照' },
    { id: 'qd10', name: '台东步行街', price: 0, studentPrice: 0, duration: '2h', type: 'food', rating: 4.2, free: true, tips: '青岛最热闹的夜市小吃街' }
  ],
  'suzhou': [
    { id: 'sz1', name: '拙政园', price: 70, studentPrice: 35, duration: '2-3h', type: 'culture', rating: 4.6, free: false, tips: '中国四大名园之一，建议请讲解' },
    { id: 'sz2', name: '平江路历史街区', price: 0, studentPrice: 0, duration: '2-3h', type: 'culture', rating: 4.5, free: true, tips: '苏州古城缩影，小桥流水人家' },
    { id: 'sz3', name: '苏州博物馆', price: 0, studentPrice: 0, duration: '2h', type: 'culture', rating: 4.8, free: true, tips: '贝聿铭设计，必去！需提前预约' },
    { id: 'sz4', name: '狮子林', price: 40, studentPrice: 20, duration: '1.5h', type: 'culture', rating: 4.4, free: false, tips: '假山迷宫有意思，与拙政园、苏博相邻' },
    { id: 'sz5', name: '山塘街', price: 0, studentPrice: 0, duration: '2h', type: 'food', rating: 4.3, free: true, tips: '七里山塘，夜景好看，游船55元学生27元' },
    { id: 'sz6', name: '虎丘', price: 70, studentPrice: 35, duration: '2h', type: 'culture', rating: 4.5, free: false, tips: '吴中第一名胜，斜塔' },
    { id: 'sz7', name: '留园', price: 55, studentPrice: 27, duration: '2h', type: 'culture', rating: 4.5, free: false, tips: '四大名园之一，小巧精致' },
    { id: 'sz8', name: '金鸡湖', price: 0, studentPrice: 0, duration: '2-3h', type: 'nature', rating: 4.5, free: true, tips: '园区现代化景观，东方之门，夜景喷泉' },
    { id: 'sz9', name: '寒山寺', price: 20, studentPrice: 10, duration: '1h', type: 'culture', rating: 4.1, free: false, tips: '姑苏城外寒山寺，新年敲钟有名' },
    { id: 'sz10', name: '观前街', price: 0, studentPrice: 0, duration: '2h', type: 'shopping', rating: 4.0, free: true, tips: '市中心商圈，采芝斋等老字号' }
  ]
}

export default attractions
