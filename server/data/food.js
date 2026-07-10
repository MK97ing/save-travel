// 餐饮数据 - 基于本地平民餐饮真实价格（2024-2025年参考价，单位：元）
// 推荐本地小吃、平民餐馆，避开网红溢价店
export const food = {
  'hangzhou': {
    avgDailyCost: { min: 35, max: 60 },
    cheapEats: [
      { name: '新丰小吃', type: '本地小吃', avgPrice: 15, signature: '虾肉小笼、牛肉粉丝、喉口馒头', tips: '杭州老牌平民小吃，分店多' },
      { name: '知味观(外卖部)', type: '本地小吃', avgPrice: 18, signature: '猫耳朵、片儿川、小笼包', tips: '不要去堂食总店贵，外卖部或分店性价比高' },
      { name: '外婆家(杭帮菜)', type: '连锁餐饮', avgPrice: 45, signature: '茶香鸡、麻婆豆腐、西湖醋鱼', tips: '平价杭帮菜连锁，麻婆豆腐3元' },
      { name: '新白鹿餐厅', type: '连锁餐饮', avgPrice: 40, signature: '蛋黄鸡翅、鱼香肉丝、糖醋排骨', tips: '比外婆家更便宜的杭帮菜' },
      { name: '大学城垃圾街', type: '小吃街', avgPrice: 25, signature: '各类小吃', tips: '滨江高教园小吃街，学生价' },
      { name: '兰州拉面/沙县小吃', type: '快餐', avgPrice: 15, signature: '拉面、蒸饺、盖浇饭', tips: '全国通用，省钱保底' }
    ],
    mustTry: ['片儿川', '龙井虾仁(贵可跳过)', '定胜糕', '葱包桧', '猫耳朵']
  },
  'nanjing': {
    avgDailyCost: { min: 30, max: 50 },
    cheapEats: [
      { name: '尹氏鸡汁汤包', type: '本地小吃', avgPrice: 20, signature: '鸡汁汤包、鸭血粉丝汤', tips: '南京老牌汤包店' },
      { name: '回味鸭血粉丝汤', type: '本地小吃', avgPrice: 18, signature: '鸭血粉丝汤、汤包', tips: '连锁品牌，随处可见' },
      { name: '南京大牌档(平价档)', type: '连锁餐饮', avgPrice: 50, signature: '盐水鸭、狮子头、美龄粥', tips: '环境有特色，人均可控' },
      { name: '老门东小吃街', type: '小吃街', avgPrice: 30, signature: '小郑酥烧饼、蒋有记锅贴', tips: '比夫子庙便宜好吃' },
      { name: '南京林业大学香樟苑', type: '高校食堂', avgPrice: 15, signature: '各类食堂菜', tips: '高校食堂，便宜好吃' },
      { name: '蓝老大糖粥藕', type: '本地小吃', avgPrice: 10, signature: '糖粥藕、赤豆元宵', tips: '老南京甜品，便宜' }
    ],
    mustTry: ['鸭血粉丝汤', '盐水鸭(可买真空包装)', '鸡汁汤包', '牛肉锅贴', '赤豆元宵']
  },
  'wuhan': {
    avgDailyCost: { min: 28, max: 45 },
    cheapEats: [
      { name: '热干面(街头早餐摊)', type: '本地小吃', avgPrice: 5, signature: '热干面、蛋酒', tips: '早餐随便找个路边摊，5元搞定' },
      { name: '赵师傅红油热干面', type: '本地小吃', avgPrice: 10, signature: '红油热干面、油饼包烧麦', tips: '粮道街网红店但确实好吃' },
      { name: '粮道街小吃', type: '小吃街', avgPrice: 25, signature: '各类过早小吃', tips: '武汉最火小吃街之一' },
      { name: '户部巷(选择性吃)', type: '小吃街', avgPrice: 30, signature: '石太婆热干面、徐嫂糊汤粉', tips: '主街贵，小巷子里找本地人吃的店' },
      { name: '湖大/武大食堂', type: '高校食堂', avgPrice: 12, signature: '食堂菜', tips: '高校食堂便宜' },
      { name: '靓靓蒸虾(夏天)', type: '本地餐饮', avgPrice: 60, signature: '蒸虾、凉面', tips: '夏天来武汉必吃，但略贵可拼' }
    ],
    mustTry: ['热干面', '三鲜豆皮', '蛋酒', '面窝', '糊汤粉', '油饼包烧麦']
  },
  'changsha': {
    avgDailyCost: { min: 30, max: 50 },
    cheapEats: [
      { name: '黑色经典臭豆腐', type: '本地小吃', avgPrice: 10, signature: '臭豆腐、糖油粑粑', tips: '连锁品牌，随处可见' },
      { name: '文和友老长沙大香肠', type: '本地小吃', avgPrice: 13, signature: '大香肠', tips: '尝鲜即可' },
      { name: '炊烟小炒黄牛肉', type: '连锁餐饮', avgPrice: 55, signature: '小炒黄牛肉、剁椒鱼头', tips: '湘菜连锁，人均可控' },
      { name: '笨萝卜浏阳菜馆', type: '本地餐饮', avgPrice: 40, signature: '酸菜炒粉皮、小炒肉', tips: '平价湘菜，本地人常去' },
      { name: '麓山南路大学城', type: '小吃街', avgPrice: 25, signature: '帅哥烧饼、各类小吃', tips: '湖大中南大学附近，学生价' },
      { name: '冬瓜山小吃', type: '小吃街', avgPrice: 25, signature: '冬瓜山肉肠、紫苏桃子姜', tips: '本地人常去夜市' },
      { name: '公交新村粉店', type: '本地小吃', avgPrice: 12, signature: '牛肉粉、肉丝粉', tips: '长沙人气粉店' }
    ],
    mustTry: ['臭豆腐', '糖油粑粑', '剁椒鱼头(拼单)', '长沙米粉', '茶颜悦色(奶茶，约16元)']
  },
  'chengdu': {
    avgDailyCost: { min: 30, max: 50 },
    cheapEats: [
      { name: '建设巷小吃街', type: '小吃街', avgPrice: 30, signature: '徐亮烤蹄、傅强排骨', tips: '电子科大附近，学生价，本地人推荐' },
      { name: '龙抄手(总店小吃部)', type: '本地小吃', avgPrice: 20, signature: '龙抄手、钟水饺、担担面', tips: '小吃部便宜，不要点宴席' },
      { name: '陈麻婆豆腐(青华路店)', type: '本地餐饮', avgPrice: 35, signature: '麻婆豆腐、回锅肉', tips: '老字号，麻婆豆腐便宜下饭' },
      { name: '钢管厂五区小郡肝串串', type: '串串香', avgPrice: 45, signature: '小郡肝、牛肉串', tips: '串串香人均可控，数签签' },
      { name: '奎星楼街', type: '美食街', avgPrice: 35, signature: '冒椒火辣、各类小吃', tips: '宽窄巷子附近的美食街' },
      { name: '川大/电子科大食堂', type: '高校食堂', avgPrice: 12, signature: '食堂菜', tips: '高校食堂' }
    ],
    mustTry: ['火锅(拼单人均50+)', '串串香', '龙抄手', '钟水饺', '担担面', '兔头(敢尝试的话)']
  },
  'chongqing': {
    avgDailyCost: { min: 28, max: 48 },
    cheapEats: [
      { name: '重庆小面(街头店)', type: '本地小吃', avgPrice: 8, signature: '小面、豌杂面', tips: '随便找家居民区的小面店都好吃' },
      { name: '花市豌杂面', type: '本地小吃', avgPrice: 12, signature: '豌杂面', tips: '老字号，小面Top' },
      { name: '较场口吃街', type: '小吃街', avgPrice: 25, signature: '好又来酸辣粉、山城小汤圆', tips: '解放碑附近' },
      { name: '珮姐老火锅(拼单)', type: '火锅', avgPrice: 65, signature: '毛肚、鸭肠、黄喉', tips: '网红火锅，可找人拼单AA' },
      { name: '德庄/刘一手火锅', type: '火锅', avgPrice: 55, signature: '火锅', tips: '连锁火锅，人均略低' },
      { name: '磁器口鸡杂', type: '本地餐饮', avgPrice: 35, signature: '黔江鸡杂', tips: '磁器口古镇内的鸡杂店，人均30-40' },
      { name: '大学城熙街', type: '小吃街', avgPrice: 22, signature: '各类小吃', tips: '重大、川美附近，学生价' }
    ],
    mustTry: ['重庆小面', '火锅(必吃！)', '酸辣粉', '毛血旺', '山城小汤圆', '冰粉']
  },
  'xian': {
    avgDailyCost: { min: 30, max: 50 },
    cheapEats: [
      { name: '回民街(大皮院/西羊市)', type: '小吃街', avgPrice: 35, signature: '泡馍、肉夹馍、甑糕', tips: '不要在回民街主街吃，往里走大皮院、西羊市' },
      { name: '老孙家泡馍(别去)', type: '避坑提示', avgPrice: 0, signature: '', tips: '游客店贵且不好吃，找老米家泡馍或本地人店' },
      { name: '老米家泡馍', type: '本地餐饮', avgPrice: 30, signature: '牛羊肉泡馍', tips: '本地人常去的泡馍店' },
      { name: '子午路张记肉夹馍', type: '本地小吃', avgPrice: 12, signature: '肉夹馍、凉皮、冰峰', tips: '三秦套餐：肉夹馍+凉皮+冰峰=20元' },
      { name: '永兴坊', type: '美食街', avgPrice: 40, signature: '摔碗酒、陕北小吃', tips: '陕北风味集中地，可选择性吃' },
      { name: '洒金桥', type: '小吃街', avgPrice: 25, signature: '马二酸汤水饺、老金家蛋菜夹馍', tips: '本地人推荐的美食街，比回民街便宜' },
      { name: '陕师大/西大食堂', type: '高校食堂', avgPrice: 10, signature: '食堂菜', tips: '高校食堂便宜' }
    ],
    mustTry: ['肉夹馍', '牛羊肉泡馍', '凉皮', 'biangbiang面', '甑糕', '冰峰汽水']
  },
  'xiamen': {
    avgDailyCost: { min: 35, max: 55 },
    cheapEats: [
      { name: '八市(第八菜市场)', type: '本地市场', avgPrice: 30, signature: '阿杰五香、朱记手撕鸡', tips: '本地人菜市场，海鲜加工便宜' },
      { name: '沙茶面(街头店)', type: '本地小吃', avgPrice: 15, signature: '沙茶面、海蛎煎', tips: '找居民区的沙茶面店，15元左右' },
      { name: '乌糖沙茶面', type: '本地小吃', avgPrice: 20, signature: '沙茶面', tips: '网红但确实好吃，料自己加' },
      { name: '曾厝垵(选择性吃)', type: '小吃街', avgPrice: 35, signature: '各类小吃', tips: '商业化重，选择性尝鲜' },
      { name: '中山路局口街', type: '小吃街', avgPrice: 25, signature: '局口拌面、莲欢海蛎煎', tips: '中山路小巷子里的老店' },
      { name: '厦门大学食堂', type: '高校食堂', avgPrice: 15, signature: '食堂菜', tips: '厦大食堂，需要学生卡但可借' },
      { name: '1980烧肉粽', type: '本地小吃', avgPrice: 12, signature: '烧肉粽、沙茶面', tips: '中山路老字号' }
    ],
    mustTry: ['沙茶面', '海蛎煎', '土笋冻(敢尝试的话)', '姜母鸭', '花生汤', '烧肉粽']
  },
  'qingdao': {
    avgDailyCost: { min: 35, max: 60 },
    cheapEats: [
      { name: '台东步行街', type: '小吃街', avgPrice: 30, signature: '各类海鲜小吃、烤鱿鱼', tips: '青岛最热闹夜市，海鲜小吃多' },
      { name: '船歌鱼水饺', type: '连锁餐饮', avgPrice: 45, signature: '鲅鱼水饺、墨鱼水饺', tips: '鱼水饺连锁，人均可控' },
      { name: '波螺油子·青岛本帮菜', type: '本地餐饮', avgPrice: 50, signature: '辣炒蛤蜊、油焖大虾', tips: '本帮菜，可拼单' },
      { name: '劈柴院(选择性吃)', type: '小吃街', avgPrice: 30, signature: '豆腐脑、烤海鲜', tips: '游客多，注意价格' },
      { name: '营口路市场', type: '海鲜市场', avgPrice: 50, signature: '海鲜加工', tips: '市场买海鲜找啤酒屋加工，人均50-60' },
      { name: '青岛啤酒屋', type: '本地特色', avgPrice: 25, signature: '散啤、辣炒蛤蜊', tips: '本地人喝啤酒吃蛤蜊的地方' },
      { name: '中国海洋大学食堂', type: '高校食堂', avgPrice: 15, signature: '食堂菜', tips: '高校食堂' }
    ],
    mustTry: ['青岛啤酒(塑料袋装散啤)', '辣炒蛤蜊', '鲅鱼水饺', '烤鱿鱼', '海菜凉粉']
  },
  'suzhou': {
    avgDailyCost: { min: 32, max: 52 },
    cheapEats: [
      { name: '哑巴生煎', type: '本地小吃', avgPrice: 18, signature: '生煎馒头、泡泡小馄饨', tips: '苏州老字号生煎' },
      { name: '同得兴面馆', type: '本地小吃', avgPrice: 22, signature: '枫镇大肉面、三虾面', tips: '苏式面代表，枫镇大肉面是特色' },
      { name: '朱鸿兴面馆', type: '本地小吃', avgPrice: 18, signature: '焖肉面、爆鱼面', tips: '苏式面馆连锁，便宜好吃' },
      { name: '平江路小吃', type: '小吃街', avgPrice: 25, signature: '狐狸家酸奶、鸡脚旮旯', tips: '平江路上小吃多，但略贵' },
      { name: '观前街太监弄', type: '美食街', avgPrice: 30, signature: '陆稿荐、采芝斋', tips: '老字号集中，可买伴手礼' },
      { name: '苏大食堂', type: '高校食堂', avgPrice: 12, signature: '食堂菜', tips: '苏州大学食堂' },
      { name: '裕兴记面馆', type: '本地小吃', avgPrice: 25, signature: '三虾面、蟹黄面', tips: '高端点的苏式面，但三虾面值得尝' }
    ],
    mustTry: ['生煎馒头', '苏式汤面', '松鼠桂鱼(贵可拼单)', '鸡头米甜品', '海棠糕', '梅花糕']
  }
}

// 餐饮档位说明
export const foodTiers = {
  budget: { name: '极限省钱', multiplier: 0.8, desc: '小吃摊+高校食堂为主' },
  standard: { name: '标准穷游', multiplier: 1, desc: '本地小吃+平价连锁' },
  comfortable: { name: '偶尔改善', multiplier: 1.3, desc: '可吃1-2顿特色正餐' }
}

export default food
