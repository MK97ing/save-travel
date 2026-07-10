// 住宿数据 - 基于青旅、平价酒店真实价格（2024-2025年参考价，单位：元/晚）
// 优先推荐青旅床位，符合学生穷游场景
export const accommodation = {
  'hangzhou': [
    { id: 'hz-a1', name: '杭州国际青年旅舍(南山路店)', type: 'hostel', bedPrice: 55, privateRoom: null, rating: 4.5, location: '上城区南山路', near: '西湖', tips: '位置绝佳，步行到西湖5分钟' },
    { id: 'hz-a2', name: '杭州青芝坞青旅', type: 'hostel', bedPrice: 45, privateRoom: 140, rating: 4.3, location: '西湖区青芝坞', near: '植物园/浙大', tips: '文艺小村落氛围' },
    { id: 'hz-a3', name: '背包十年青年旅舍(杭州店)', type: 'hostel', bedPrice: 60, privateRoom: null, rating: 4.6, location: '拱墅区', near: '运河', tips: '连锁品牌，氛围好' },
    { id: 'hz-a4', name: '汉庭酒店(西湖店)', type: 'budgetHotel', bedPrice: null, privateRoom: 180, rating: 4.2, location: '上城区', near: '西湖', tips: '经济连锁，干净卫生' },
    { id: 'hz-a5', name: '7天连锁酒店(河坊街店)', type: 'budgetHotel', bedPrice: null, privateRoom: 140, rating: 4.0, location: '上城区', near: '河坊街', tips: '交通便利' }
  ],
  'nanjing': [
    { id: 'nj-a1', name: '南京国际青年旅舍(夫子庙店)', type: 'hostel', bedPrice: 45, privateRoom: 130, rating: 4.4, location: '秦淮区', near: '夫子庙', tips: '老门东附近，夜景好' },
    { id: 'nj-a2', name: '南京瞻园国际青年旅舍', type: 'hostel', bedPrice: 40, privateRoom: 120, rating: 4.3, location: '秦淮区', near: '瞻园/夫子庙', tips: '园林式青旅，有氛围' },
    { id: 'nj-a3', name: '时光青旅(新街口店)', type: 'hostel', bedPrice: 50, privateRoom: null, rating: 4.5, location: '玄武区', near: '新街口', tips: '市中心，交通方便' },
    { id: 'nj-a4', name: '如家酒店(南京夫子庙店)', type: 'budgetHotel', bedPrice: null, privateRoom: 160, rating: 4.2, location: '秦淮区', near: '夫子庙', tips: '连锁酒店' },
    { id: 'nj-a5', name: '7天酒店(南京火车站店)', type: 'budgetHotel', bedPrice: null, privateRoom: 110, rating: 3.9, location: '玄武区', near: '南京站', tips: '赶车方便' }
  ],
  'wuhan': [
    { id: 'wh-a1', name: '武汉探路者国际青年旅舍', type: 'hostel', bedPrice: 40, privateRoom: 120, rating: 4.4, location: '武昌区', near: '昙华林/户部巷', tips: '昙华林文艺区' },
    { id: 'wh-a2', name: '武汉江城之星青旅', type: 'hostel', bedPrice: 35, privateRoom: null, rating: 4.2, location: '江汉区', near: '汉口江滩', tips: '汉口区域，性价比高' },
    { id: 'wh-a3', name: '背包客青旅(光谷店)', type: 'hostel', bedPrice: 38, privateRoom: 100, rating: 4.1, location: '洪山区', near: '光谷/武大', tips: '高校附近' },
    { id: 'wh-a4', name: '7天连锁(黄鹤楼店)', type: 'budgetHotel', bedPrice: null, privateRoom: 130, rating: 4.0, location: '武昌区', near: '黄鹤楼', tips: '景点近' },
    { id: 'wh-a5', name: '汉庭酒店(江汉路店)', type: 'budgetHotel', bedPrice: null, privateRoom: 150, rating: 4.2, location: '江汉区', near: '江汉路', tips: '商圈中心' }
  ],
  'changsha': [
    { id: 'cs-a1', name: '长沙国际青年旅舍', type: 'hostel', bedPrice: 38, privateRoom: 110, rating: 4.3, location: '岳麓区', near: '岳麓山/湖大', tips: '大学城附近，美食多' },
    { id: 'cs-a2', name: '长沙书院国际青年旅舍', type: 'hostel', bedPrice: 42, privateRoom: 125, rating: 4.4, location: '天心区', near: '天心阁/坡子街', tips: '市中心位置' },
    { id: 'cs-a3', name: '背包十年(长沙店)', type: 'hostel', bedPrice: 55, privateRoom: null, rating: 4.6, location: '芙蓉区', near: '五一广场', tips: '连锁品牌，氛围好' },
    { id: 'cs-a4', name: '如家酒店(五一广场店)', type: 'budgetHotel', bedPrice: null, privateRoom: 150, rating: 4.2, location: '芙蓉区', near: '五一广场/IFS', tips: '最繁华地段' },
    { id: 'cs-a5', name: '7天酒店(岳麓山店)', type: 'budgetHotel', bedPrice: null, privateRoom: 110, rating: 4.0, location: '岳麓区', near: '岳麓山', tips: '爬山方便' }
  ],
  'chengdu': [
    { id: 'cd-a1', name: '成都梦之旅国际青年旅舍', type: 'hostel', bedPrice: 40, privateRoom: 120, rating: 4.5, location: '武侯区', near: '武侯祠/锦里', tips: '老牌青旅，氛围好' },
    { id: 'cd-a2', name: '成都懒骨头青年旅舍', type: 'hostel', bedPrice: 45, privateRoom: 130, rating: 4.6, location: '青羊区', near: '宽窄巷子/人民公园', tips: '口碑好，有天台' },
    { id: 'cd-a3', name: '成都四号工厂国际青年旅舍', type: 'hostel', bedPrice: 42, privateRoom: 125, rating: 4.4, location: '青羊区', near: '宽窄巷子', tips: '工业风设计' },
    { id: 'cd-a4', name: '汉庭酒店(春熙路店)', type: 'budgetHotel', bedPrice: null, privateRoom: 170, rating: 4.2, location: '锦江区', near: '春熙路/太古里', tips: '商圈中心' },
    { id: 'cd-a5', name: '7天连锁(武侯祠店)', type: 'budgetHotel', bedPrice: null, privateRoom: 120, rating: 4.0, location: '武侯区', near: '武侯祠', tips: '锦里附近' }
  ],
  'chongqing': [
    { id: 'cq-a1', name: '重庆磁器口纯真年代青年旅舍', type: 'hostel', bedPrice: 35, privateRoom: 100, rating: 4.3, location: '沙坪坝区', near: '磁器口', tips: '磁器口古镇内' },
    { id: 'cq-a2', name: '重庆解放碑洪崖洞青年旅舍', type: 'hostel', bedPrice: 45, privateRoom: 130, rating: 4.4, location: '渝中区', near: '解放碑/洪崖洞', tips: '江景房，夜景好' },
    { id: 'cq-a3', name: '重庆瓦舍国际青年旅舍', type: 'hostel', bedPrice: 40, privateRoom: 120, rating: 4.5, location: '渝中区', near: '较场口', tips: '设计感好' },
    { id: 'cq-a4', name: '如家酒店(解放碑店)', type: 'budgetHotel', bedPrice: null, privateRoom: 160, rating: 4.2, location: '渝中区', near: '解放碑', tips: '市中心' },
    { id: 'cq-a5', name: '7天酒店(观音桥店)', type: 'budgetHotel', bedPrice: null, privateRoom: 120, rating: 4.0, location: '江北区', near: '观音桥', tips: '江北商圈' }
  ],
  'xian': [
    { id: 'xa-a1', name: '西安书院青年旅舍', type: 'hostel', bedPrice: 38, privateRoom: 115, rating: 4.5, location: '碑林区', near: '南门/碑林', tips: '仿古庭院风格，老牌青旅' },
    { id: 'xa-a2', name: '西安七贤国际青年旅舍', type: 'hostel', bedPrice: 40, privateRoom: 120, rating: 4.6, location: '新城区', near: '火车站', tips: '百年老宅，获奖青旅' },
    { id: 'xa-a3', name: '西安汉唐驿国际青年旅舍', type: 'hostel', bedPrice: 42, privateRoom: 125, rating: 4.4, location: '碑林区', near: '钟鼓楼/回民街', tips: '位置好，交通方便' },
    { id: 'xa-a4', name: '汉庭酒店(钟楼店)', type: 'budgetHotel', bedPrice: null, privateRoom: 160, rating: 4.2, location: '碑林区', near: '钟鼓楼', tips: '市中心' },
    { id: 'xa-a5', name: '7天连锁(大雁塔店)', type: 'budgetHotel', bedPrice: null, privateRoom: 130, rating: 4.0, location: '雁塔区', near: '大雁塔/大唐不夜城', tips: '曲江区域' }
  ],
  'xiamen': [
    { id: 'xm-a1', name: '厦门国际青年旅舍', type: 'hostel', bedPrice: 50, privateRoom: 150, rating: 4.4, location: '思明区', near: '南华路/厦大', tips: '华新路老别墅' },
    { id: 'xm-a2', name: '厦门卢卡国际青年旅舍', type: 'hostel', bedPrice: 48, privateRoom: 145, rating: 4.5, location: '思明区', near: '轮渡/中山路', tips: '近码头，去鼓浪屿方便' },
    { id: 'xm-a3', name: '曾厝垵梦旅人音乐客栈', type: 'hostel', bedPrice: 45, privateRoom: 140, rating: 4.3, location: '思明区', near: '曾厝垵/环岛路', tips: '海边客栈，有音乐氛围' },
    { id: 'xm-a4', name: '如家酒店(中山路店)', type: 'budgetHotel', bedPrice: null, privateRoom: 180, rating: 4.2, location: '思明区', near: '中山路', tips: '老城区中心' },
    { id: 'xm-a5', name: '7天酒店(厦大店)', type: 'budgetHotel', bedPrice: null, privateRoom: 140, rating: 4.0, location: '思明区', near: '厦大/南普陀', tips: '学校附近' }
  ],
  'qingdao': [
    { id: 'qd-a1', name: '青岛奥博维特国际青年旅舍', type: 'hostel', bedPrice: 42, privateRoom: 125, rating: 4.5, location: '市南区', near: '信号山/观象山', tips: '天文台旧址，视野好' },
    { id: 'qd-a2', name: '青岛麦子青年旅社', type: 'hostel', bedPrice: 40, privateRoom: 120, rating: 4.4, location: '市南区', near: '中山路/栈桥', tips: '老城区德式建筑' },
    { id: 'qd-a3', name: '青岛巢城青年旅舍', type: 'hostel', bedPrice: 45, privateRoom: 135, rating: 4.3, location: '市南区', near: '八大关', tips: '近海边' },
    { id: 'qd-a4', name: '汉庭酒店(栈桥店)', type: 'budgetHotel', bedPrice: null, privateRoom: 150, rating: 4.2, location: '市南区', near: '栈桥/火车站', tips: '海滨区域' },
    { id: 'qd-a5', name: '7天酒店(台东店)', type: 'budgetHotel', bedPrice: null, privateRoom: 110, rating: 4.0, location: '市北区', near: '台东步行街', tips: '夜市小吃方便' }
  ],
  'suzhou': [
    { id: 'sz-a1', name: '苏州明堂国际青年旅舍', type: 'hostel', bedPrice: 45, privateRoom: 135, rating: 4.5, location: '姑苏区', near: '平江路', tips: '平江路上，老房子改造' },
    { id: 'sz-a2', name: '苏州明涵堂国际青年旅舍', type: 'hostel', bedPrice: 42, privateRoom: 125, rating: 4.4, location: '姑苏区', near: '山塘街', tips: '山塘街边上，古色古香' },
    { id: 'sz-a3', name: '苏州浮生四季青年旅舍', type: 'hostel', bedPrice: 40, privateRoom: 120, rating: 4.3, location: '姑苏区', near: '观前街', tips: '苏州园林式青旅' },
    { id: 'sz-a4', name: '如家酒店(观前街店)', type: 'budgetHotel', bedPrice: null, privateRoom: 160, rating: 4.2, location: '姑苏区', near: '观前街/平江路', tips: '市中心' },
    { id: 'sz-a5', name: '7天酒店(石路店)', type: 'budgetHotel', bedPrice: null, privateRoom: 120, rating: 4.0, location: '姑苏区', near: '山塘街/石路', tips: '交通方便' }
  ]
}

// 住宿档位说明
export const accommodationTiers = {
  budget: { name: '极限穷游', bedType: '青旅床位', priceMultiplier: 1 },
  standard: { name: '标准穷游', bedType: '青旅床位/特价单间', priceMultiplier: 1.2 },
  comfortable: { name: '舒适穷游', bedType: '经济连锁单间', priceMultiplier: 1.5 }
}

export default accommodation
