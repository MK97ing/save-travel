// 避坑指南数据 - 基于真实游客经验整理
export const tips = {
  'hangzhou': [
    { type: 'warning', title: '西湖不要坐手摇船', content: '西湖边拉客的手摇船开价很高，150元/小时起，不如坐公共游船或环湖骑行', level: 'high' },
    { type: 'warning', title: '河坊街小吃慎买', content: '河坊街的小吃价格偏贵且不正宗，买特产建议去正规超市', level: 'medium' },
    { type: 'info', title: '灵隐寺门票须知', content: '灵隐寺在飞来峰景区内，需先买飞来峰门票45元，进入灵隐寺还要另买30元香火券', level: 'medium' },
    { type: 'info', title: '西溪湿地免费日', content: '西溪湿地每周一免费开放，但需提前预约，其他时间学生票40元', level: 'low' },
    { type: 'warning', title: '龙井村买茶谨慎', content: '龙井村拉客喝茶买茶的要谨慎，容易被宰，买茶建议去正规茶叶店', level: 'high' },
    { type: 'tip', title: '免费景点真的很多', content: '西湖、九溪烟树、龙井村、京杭大运河、浙江省博物馆都是免费的，足够玩2-3天', level: 'low' }
  ],
  'nanjing': [
    { type: 'warning', title: '夫子庙小吃贵', content: '夫子庙主街的小吃又贵又不正宗，想吃南京小吃去老门东或明瓦廊', level: 'high' },
    { type: 'info', title: '景点预约很重要', content: '中山陵、南京博物院、侵华日军南京大屠杀遇难同胞纪念馆都需要提前在公众号预约，周一闭馆(法定节假日除外)', level: 'high' },
    { type: 'tip', title: '明孝陵早7点前免费', content: '早起的同学可以7点前进入明孝陵，免费进入，可以省70元门票', level: 'low' },
    { type: 'warning', title: '雨花台不要买雨花石', content: '景区门口卖的雨花石基本都是假的，不要花钱买', level: 'medium' },
    { type: 'info', title: '秦淮河游船可选', content: '秦淮河游船白天100元晚上120元，学生半价，预算有限可以在岸边看看夜景也很美', level: 'medium' },
    { type: 'tip', title: '南京博物院必去', content: '南京博物院是中国三大博物馆之一，免费但一定要提前预约，民国馆很有特色', level: 'low' }
  ],
  'wuhan': [
    { type: 'warning', title: '户部巷慎吃正餐', content: '户部巷可以尝鲜，但不推荐在那里吃正餐，价格贵且味道一般，粮道街更值得去', level: 'high' },
    { type: 'tip', title: '轮渡只要1.5元', content: '武汉长江轮渡只要1.5元，比几十元的游船划算太多，还能欣赏长江两岸风光', level: 'low' },
    { type: 'info', title: '省博必须预约', content: '湖北省博物馆免费但必须提前预约，越王勾践剑和曾侯乙编钟是镇馆之宝，必看', level: 'high' },
    { type: 'warning', title: '黄鹤楼可以不进', content: '黄鹤楼门票70元学生票35元，如果只是想拍照可以在门口或长江大桥上拍，不一定要进去', level: 'medium' },
    { type: 'tip', title: '东湖绿道免费骑行', content: '东湖绿道是免费的，可以租自行车骑行，湖中道风景最美，比收费景区值多了', level: 'low' },
    { type: 'info', title: '武汉大学预约', content: '武汉大学平时可以进，但樱花季需要提前3天预约，没预约进不去', level: 'medium' }
  ],
  'changsha': [
    { type: 'warning', title: '橘子洲小火车可省', content: '橘子洲小火车40元/人，其实走路游览也可以，洲不大，边走边拍1小时左右能到青年毛泽东雕像', level: 'medium' },
    { type: 'tip', title: '岳麓山步行路线', content: '岳麓山建议从湖南大学南大门进，步行上山到爱晚亭、麓山寺，东门坐索道或滑道下山', level: 'low' },
    { type: 'info', title: '省博必须预约', content: '湖南省博物馆免费但必须提前预约，马王堆汉墓文物必看，辛追夫人是镇馆之宝', level: 'high' },
    { type: 'warning', title: '火宫殿贵且一般', content: '火宫殿是游客店，价格贵味道一般，长沙本地人很少去，吃小吃去坡子街其他店或太平街', level: 'medium' },
    { type: 'tip', title: '大学城美食多', content: '湖南大学、中南大学附近的麓山南路美食多又便宜，帅哥烧饼等都在那边', level: 'low' },
    { type: 'info', title: '茶颜悦色随处有', content: '茶颜悦色在长沙遍地都是，不用排队在某一家买，往前走几步就有另一家', level: 'low' }
  ],
  'chengdu': [
    { type: 'warning', title: '熊猫基地一定要早去', content: '成都大熊猫繁育研究基地一定要早上7:30开园就去！上午9-11点熊猫最活跃，下午熊猫都在睡觉', level: 'high' },
    { type: 'warning', title: '锦里宽窄巷子小吃贵', content: '锦里和宽窄巷子的小吃又贵又不正宗，随便逛逛拍拍照就好，吃东西去建设路或奎星楼街', level: 'high' },
    { type: 'info', title: '火锅不要在景区吃', content: '春熙路、锦里附近的火锅很多是游客店，价格贵味道一般，用大众点评找居民区附近评分高的店', level: 'medium' },
    { type: 'tip', title: '人民公园喝盖碗茶', content: '人民公园鹤鸣茶社喝盖碗茶十几元一杯，可以坐一下午体验成都慢生活，还能掏耳朵', level: 'low' },
    { type: 'warning', title: '春熙路美女拉客警惕', content: '春熙路有拉客做美容美发、街拍的，不要理，直接走，容易被宰', level: 'high' },
    { type: 'tip', title: '建设路小吃必去', content: '电子科大附近的建设巷小吃街是本地人推荐的，好吃不贵，徐亮烤蹄、傅强排骨都在那边', level: 'low' }
  ],
  'chongqing': [
    { type: 'warning', title: '不要完全信导航', content: '重庆是8D魔幻城市，导航经常不准，因为你以为在1楼其实在11楼，多问本地人', level: 'high' },
    { type: 'info', title: '长江索道选对方向', content: '长江索道从新华路(渝中区)坐排队很长，建议从上新街(南岸区)坐，排队人少很多，票价一样20元学生10元', level: 'medium' },
    { type: 'warning', title: '洪崖洞不用进景区', content: '洪崖洞最佳观赏位置是在千厮门大桥上或者江对面，不需要进景区里面，里面就是商业街', level: 'medium' },
    { type: 'tip', title: '坐轮渡只要5元', content: '朝天门到大剧院的轮渡只要5元，比长江索道便宜还能看两江交汇风景', level: 'low' },
    { type: 'warning', title: '磁器口陈麻花排队可省', content: '磁器口陈麻花很多家都在排队，其实味道都差不多，不用非得排某一家最长的', level: 'low' },
    { type: 'info', title: '穿舒适的鞋子', content: '重庆全是坡坡坎坎，一定要穿舒适的运动鞋，不要穿高跟鞋，走路会走到怀疑人生', level: 'high' }
  ],
  'xian': [
    { type: 'warning', title: '回民街主街慎吃', content: '回民街主街(北院门)是游客街，东西贵且不正宗，往里走大皮院、西羊市、洒金桥才是本地人吃的地方', level: 'high' },
    { type: 'warning', title: '兵马俑门口防骗局', content: '去兵马俑在火车站坐正规游5路(306路)，不要坐门口拉客的假游5，也不要在门口买玉买纪念品', level: 'high' },
    { type: 'info', title: '兵马俑一定要请讲解', content: '兵马俑三分看七分听，建议请讲解(或租电子讲解器)，不然就是看泥人，讲解费AA拼团很便宜', level: 'medium' },
    { type: 'warning', title: '假兵马俑景点', content: '注意！有个叫"溯源秦皇陵"或"梦回大秦"的景点是人造景点，不是真兵马俑，不要被拉客的骗去', level: 'high' },
    { type: 'tip', title: '陕博珍宝馆值得看', content: '陕西历史博物馆免费但难预约，可以花30元买珍宝馆门票(学生15元)，不用排队还能看何家村遗宝', level: 'medium' },
    { type: 'info', title: '大唐不夜城免费', content: '大唐不夜城是免费的！晚上去最好，不倒翁表演、灯光秀都免费，不用买门票', level: 'low' },
    { type: 'warning', title: '大雁塔不要登塔', content: '大慈恩寺门票40元学生20元，登塔另收25元，其实塔很普通不建议登，在外面拍大雁塔夜景就好', level: 'low' }
  ],
  'xiamen': [
    { type: 'warning', title: '鼓浪屿船票提前买', content: '鼓浪屿船票游客要从东渡邮轮中心码头坐，35-50元往返，一定要提前在"厦门轮渡有限公司"公众号买，现场可能买不到', level: 'high' },
    { type: 'warning', title: '鼓浪屿不要乱消费', content: '鼓浪屿上的海鲜餐厅、特产店价格很高，不要在岛上吃海鲜大餐，买伴手礼也建议回市区超市买', level: 'high' },
    { type: 'info', title: '厦门大学要预约', content: '厦门大学需要提前3天在"U厦大"公众号预约，工作日限1000人，周末限5000人，没预约进不去', level: 'high' },
    { type: 'warning', title: '曾厝垵商业化严重', content: '曾厝垵现在商业化很严重，小吃贵且味道一般，随便逛逛就好，不建议在那里吃正餐', level: 'medium' },
    { type: 'tip', title: '八市吃海鲜便宜', content: '想吃海鲜去第八菜市场(八市)，自己买海鲜找旁边店加工，加工费便宜，比鼓浪屿和曾厝垵划算太多', level: 'low' },
    { type: 'info', title: '环岛路骑行', content: '环岛路可以租自行车骑行，曾厝垵到会展中心这一段海景最美，白城沙滩人多可以再往前骑', level: 'low' }
  ],
  'qingdao': [
    { type: 'warning', title: '海鲜大排档防宰客', content: '栈桥、火车站附近的海鲜大排档要注意价格，点菜前一定要问清楚价格和计量单位(是一份还是一斤)，避免被宰', level: 'high' },
    { type: 'tip', title: '啤酒屋加工海鲜', content: '想吃海鲜去营口路市场买，然后找旁边的啤酒屋加工，加工费5-15元/菜，再打几斤散啤，人均50-60元吃得很好', level: 'low' },
    { type: 'info', title: '青岛啤酒塑料袋装', content: '青岛啤酒用塑料袋装的是本地散啤，最新鲜好喝，几块钱一斤，可以体验一下', level: 'low' },
    { type: 'warning', title: '崂山防黑导游', content: '去崂山不要坐门口拉客的黑车，不要找黑导游，坐正规公交或旅游专线，太清宫线是经典路线', level: 'medium' },
    { type: 'tip', title: '小鱼山俯瞰全景', content: '小鱼山公园门票只要10元学生5元，是俯瞰青岛红瓦绿树、碧海蓝天的最佳位置，比信号山人少视野好', level: 'low' },
    { type: 'info', title: '海边注意潮汐', content: '去海边玩注意潮汐时间，不要退潮时走太远，涨潮可能被困，注意安全', level: 'high' }
  ],
  'suzhou': [
    { type: 'warning', title: '苏州园林请讲解', content: '苏州园林三分看七分听，建议租讲解器或跟在旅游团后面听，不然就是看假山亭子，看不懂造园艺术', level: 'medium' },
    { type: 'info', title: '苏博必须预约', content: '苏州博物馆是贝聿铭设计的，免费但必须提前在公众号预约，非常值得一看，建筑本身就是艺术品', level: 'high' },
    { type: 'warning', title: '山塘街游船贵', content: '山塘街游船55元学生27元，其实沿着山塘街走走就很好，不一定要坐船，平江路也是免费的', level: 'low' },
    { type: 'tip', title: '平江路免费逛', content: '平江路历史街区是免费的，小桥流水人家，苏州古城的缩影，比山塘街人少一点', level: 'low' },
    { type: 'warning', title: '拙政园门口假导游', content: '拙政园门口有很多拉客的"导游"说能带你便宜进园或走捷径，不要信，自己买正规学生票35元', level: 'medium' },
    { type: 'info', title: '园林联票划算', content: '如果要看好几个园林，可以买园林联票比单独买便宜，拙政园+狮子林+留园等组合更划算', level: 'low' }
  ],
  // 通用避坑指南
  'general': [
    { type: 'warning', title: '车站机场黑车不要坐', content: '火车站、机场门口拉客的黑车不要坐，价格是正规出租车的好几倍，坐地铁、公交或打网约车', level: 'high' },
    { type: 'warning', title: '景区门口低价一日游', content: '景区门口发小广告的低价一日游不要信，很多是购物团，会带你去购物点消费', level: 'high' },
    { type: 'info', title: '学生证件必带', content: '一定要带学生证！大部分景点学生票半价，能省很多钱，研究生证很多景点也能用', level: 'high' },
    { type: 'tip', title: '提前预约景点', content: '现在很多博物馆、热门景点都需要提前预约，出发前一定要查好预约信息，避免白跑一趟', level: 'medium' },
    { type: 'info', title: '青旅贵重物品保管', content: '住青旅要注意保管好贵重物品，行李箱上锁，手机钱包随身携带', level: 'medium' },
    { type: 'tip', title: '错峰出行更省钱', content: '节假日、周末的住宿和交通价格会涨很多，错峰出行(非节假日、周日-周四)能省不少钱', level: 'low' }
  ]
}

export const tipsLevelColor = {
  high: '#ef4444',
  medium: '#f59e0b',
  low: '#10b981'
}

export default tips
