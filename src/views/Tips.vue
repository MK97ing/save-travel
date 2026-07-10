<template>
  <div class="tips-page">
    <div class="container">
      <!-- 页面头部 -->
      <div class="page-header">
        <h1>避坑指南</h1>
        <p class="page-subtitle">学生穷游必备防坑攻略，助你安全省钱出行</p>
        <div class="header-stats">
          <div class="stat-pill">
            <span class="stat-num">6</span>
            <span class="stat-label">大分类</span>
          </div>
          <div class="stat-pill">
            <span class="stat-num">24+</span>
            <span class="stat-label">实用贴士</span>
          </div>
          <div class="stat-pill">
            <span class="stat-num">10</span>
            <span class="stat-label">城市提醒</span>
          </div>
        </div>
      </div>

      <!-- 分类导航 -->
      <div class="category-nav">
        <button 
          class="cat-nav-btn" 
          :class="{ active: activeCategory === cat.id }"
          v-for="cat in categories" 
          :key="cat.id"
          @click="scrollToCategory(cat.id)"
        >
          <span class="nav-icon"><Icon :name="cat.icon" :size="16" /></span>
          <span>{{ cat.title }}</span>
        </button>
      </div>

      <!-- 贴士分类 -->
      <div class="tips-content">
        <div 
          class="category-section card" 
          v-for="cat in categories" 
          :key="cat.id"
          :id="'cat-' + cat.id"
        >
          <div class="section-header">
            <div class="section-icon" :style="{ background: cat.bgColor, color: cat.color }">
              <Icon :name="cat.icon" :size="24" />
            </div>
            <div class="section-title-wrap">
              <h2>{{ cat.title }}</h2>
              <p>{{ cat.desc }}</p>
            </div>
            <div class="tip-count">{{ cat.tips.length }}条</div>
          </div>
          
          <div class="tips-grid">
            <div class="tip-card" v-for="(tip, i) in cat.tips" :key="i">
              <div class="tip-number">{{ String(i + 1).padStart(2, '0') }}</div>
              <div class="tip-body">
                <h4>{{ tip.title }}</h4>
                <p>{{ tip.content }}</p>
              </div>
              <div class="tip-indicator" :style="{ background: cat.color }"></div>
            </div>
          </div>
        </div>

        <!-- 城市专属提醒 -->
        <div class="city-section card" id="cat-cities">
          <div class="section-header">
            <div class="section-icon" style="background: #fef3c7; color: #d97706;">
              <Icon name="pin" :size="20" />
            </div>
            <div class="section-title-wrap">
              <h2>热门城市专属提醒</h2>
              <p>不同城市有不同的坑，提前了解避免踩雷</p>
            </div>
            <div class="tip-count">{{ cityTips.length }}城</div>
          </div>
          
          <div class="city-grid">
            <div class="city-tip-card" v-for="ct in cityTips" :key="ct.city">
              <div class="city-header">
                <div class="city-avatar">{{ ct.city.charAt(0) }}</div>
                <div class="city-name">{{ ct.city }}</div>
              </div>
              <div class="city-tip-text">{{ ct.tip }}</div>
            </div>
          </div>
        </div>

        <!-- 紧急联系方式 -->
        <div class="emergency-card card">
          <div class="emergency-header">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #ef4444;">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            <h3>紧急联系方式</h3>
          </div>
          <div class="emergency-grid">
            <div class="emergency-item">
              <div class="em-number">110</div>
              <div class="em-label">报警电话</div>
            </div>
            <div class="emergency-item">
              <div class="em-number">120</div>
              <div class="em-label">急救电话</div>
            </div>
            <div class="emergency-item">
              <div class="em-number">12315</div>
              <div class="em-label">消费者投诉</div>
            </div>
            <div class="emergency-item">
              <div class="em-number">12301</div>
              <div class="em-label">旅游服务热线</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Icon from '../components/Icon.vue'

const activeCategory = ref('transport')

const categories = [
  {
    id: 'transport',
    icon: 'train',
    title: '交通避坑',
    desc: '出行交通是大头，选对方式能省不少钱',
    color: '#2563eb',
    bgColor: '#eff6ff',
    tips: [
      { title: '火车票提前买', content: '火车票提前15天放票，建议尽早购买；可在12306 APP设置候补，成功率很高' },
      { title: '拒绝黑车黑摩的', content: '火车站、景区门口主动拉客的黑车不要坐，价格乱喊还不安全，优先地铁、公交、正规网约车' },
      { title: '夜班火车更划算', content: '夕发朝至的卧铺/硬座可以省一晚住宿费，是学生穷游神器，提前15天抢票' },
      { title: '市内交通首选', content: '地铁是最靠谱的市内交通，短途用共享单车更方便，公交提前查好线路' }
    ]
  },
  {
    id: 'hotel',
    icon: 'hotel',
    title: '住宿避坑',
    desc: '睡得好才能玩得好，安全卫生第一位',
    color: '#059669',
    bgColor: '#ecfdf5',
    tips: [
      { title: '青旅提前预订', content: '节假日、热门旅游城市的青旅床位非常紧张，建议提前1-2周预订，优先选评分4.5以上、近地铁的' },
      { title: '注意青旅评价', content: '看评价重点关注卫生、安全、隔音三个方面，女生优先选女生间或带锁的柜子' },
      { title: '警惕低价民宿', content: '位置偏僻、图片与实物不符的低价民宿慎重，注意查看距离景区的实际距离' },
      { title: '保管贵重物品', content: '住青旅一定要把贵重物品锁柜子里，睡觉前检查门锁' }
    ]
  },
  {
    id: 'attraction',
    icon: 'ticket',
    title: '景点避坑',
    desc: '景点套路多，提前做好功课不花冤枉钱',
    color: '#d97706',
    bgColor: '#fffbeb',
    tips: [
      { title: '提前预约', content: '博物馆、知名高校、热门免费景点（如南京博物院、故宫、武大樱花季）很多需要提前1-7天在公众号预约' },
      { title: '带好学生证', content: '绝大多数景点对学生半价优惠，研究生证很多也能用，一定要带原件！' },
      { title: '拒绝一日游骗局', content: '景区门口发小广告的"低价一日游""长城一日游"基本都是购物团，不要信' },
      { title: '免费景点也精彩', content: '很多城市的免费景点质量很高，不要只盯着收费景点，合理搭配' }
    ]
  },
  {
    id: 'food',
    icon: 'food',
    title: '餐饮避坑',
    desc: '吃的地道又省钱，才是旅行的意义',
    color: '#dc2626',
    bgColor: '#fef2f2',
    tips: [
      { title: '远离景区门口', content: '景区门口的餐厅普遍贵且不正宗，多走几条街到居民区、大学周边，好吃又便宜' },
      { title: '看大众点评/美团', content: '先看评分和人均消费，避开评分低于4分的，看最新评价更真实' },
      { title: '不要在景点买特产', content: '景区的特产普遍比超市贵一倍以上，特产去当地超市或网上买更划算' },
      { title: '小吃街要甄别', content: '全国小吃街同质化严重，问问本地人推荐，或者去老城区巷子里找' }
    ]
  },
  {
    id: 'money',
    icon: 'wallet',
    title: '消费避坑',
    desc: '捂紧钱包，理性消费不踩雷',
    color: '#7c3aed',
    bgColor: '#f5f3ff',
    tips: [
      { title: '不买高价纪念品', content: '景区里动辄几十上百的纪念品成本极低，真正有纪念意义的东西往往不需要花钱' },
      { title: '警惕街头骗局', content: '不要接受陌生人送的小礼物、鲜花、红绳，接下来会找你要钱；算命、抽奖都不要信' },
      { title: '预留应急资金', content: '预算不要卡太死，预留10-20%应急资金，以防突发情况' },
      { title: '备好现金', content: '带少量现金以防手机没电或信号不好，但不要带太多，几百块足够' }
    ]
  },
  {
    id: 'safety',
    icon: 'shield',
    title: '安全提醒',
    desc: '安全第一，永远是最重要的事',
    color: '#0891b2',
    bgColor: '#ecfeff',
    tips: [
      { title: '告知家人行程', content: '出发前把行程、酒店地址告诉家人朋友，保持手机畅通，每天报平安' },
      { title: '注意人身安全', content: '不要深夜单独外出，不去偏僻的地方，喝酒量力而行，女生尽量结伴' },
      { title: '保护个人信息', content: '身份证、银行卡不要随便给人拍照，谨慎连接公共WiFi进行支付操作' },
      { title: '备好常用药品', content: '带好感冒药、肠胃药、创可贴，有特殊疾病记得带足量的药' }
    ]
  }
]

const cityTips = [
  { city: '北京', tip: '故宫、国博必须提前7天预约，周一闭馆；八达岭长城不要坐门口的黑车，去德胜门坐正规877路公交' },
  { city: '西安', tip: '兵马俑在正规窗口/官方渠道购票，不要相信火车站的"一日游"；回民街逛一圈就好，吃去洒金桥' },
  { city: '厦门', tip: '鼓浪屿船票提前在"厦门轮渡+"公众号买，现场可能买不到；不要在鼓浪屿吃海鲜大餐' },
  { city: '成都', tip: '熊猫基地建议早上7:30前到，上午熊猫更活跃；锦里、宽窄巷子逛逛就好，吃去奎星楼街' },
  { city: '重庆', tip: '重庆是3D城市，导航有时候不准，多问本地人；不要在洪崖洞、解放碑吃火锅' },
  { city: '杭州', tip: '西湖完全免费，不用相信门口的"西湖一日游"；灵隐寺在飞来峰景区里面，需要先买飞来峰门票' },
  { city: '南京', tip: '中山陵需要提前预约，周一闭馆；夫子庙小吃看看就好，吃去老门东或明瓦廊' },
  { city: '长沙', tip: '橘子洲周末小火车人多，建议步行或骑单车；湖南省博物馆一定要提前预约' },
  { city: '青岛', tip: '啤酒节期间住宿涨价厉害，提前订；吃海鲜去正规市场加工，注意问清楚加工费' },
  { city: '云南', tip: '云南旅游骗局较多，不要跟路边拉客去"低价团"；大理丽江买东西记得砍价' }
]

const scrollToCategory = (catId) => {
  activeCategory.value = catId
  const el = document.getElementById('cat-' + catId)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<style scoped>
.tips-page {
  padding: 80px 0 40px;
  min-height: calc(100vh - 80px);
}

/* 页面头部 */
.page-header {
  text-align: center;
  margin-bottom: 32px;
  padding: 40px 20px;
  background: linear-gradient(135deg, #eff6ff 0%, #f0f9ff 100%);
  border-radius: var(--radius-xl);
  position: relative;
  overflow: hidden;
}

.page-header::before {
  content: '';
  position: absolute;
  top: -50px;
  right: -50px;
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%);
  border-radius: 50%;
}

.page-header::after {
  content: '';
  position: absolute;
  bottom: -30px;
  left: -30px;
  width: 150px;
  height: 150px;
  background: radial-gradient(circle, rgba(6, 182, 212, 0.08) 0%, transparent 70%);
  border-radius: 50%;
}

.page-header h1 {
  font-size: 32px;
  font-weight: 800;
  margin-bottom: 8px;
  position: relative;
}

.page-subtitle {
  font-size: 15px;
  color: var(--text-secondary);
  margin-bottom: 20px;
  position: relative;
}

.header-stats {
  display: flex;
  justify-content: center;
  gap: 16px;
  position: relative;
}

.stat-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: white;
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-sm);
}

.stat-num {
  font-size: 18px;
  font-weight: 700;
  color: var(--primary);
}

.stat-label {
  font-size: 13px;
  color: var(--text-muted);
}

/* 分类导航 */
.category-nav {
  display: flex;
  gap: 10px;
  margin-bottom: 24px;
  overflow-x: auto;
  padding-bottom: 8px;
  scrollbar-width: none;
}

.category-nav::-webkit-scrollbar {
  display: none;
}

.cat-nav-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
  background: white;
  border: 1px solid var(--border);
  border-radius: var(--radius-full);
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: var(--transition);
  white-space: nowrap;
  flex-shrink: 0;
}

.cat-nav-btn:hover {
  border-color: var(--primary-light);
  color: var(--primary);
}

.cat-nav-btn.active {
  background: var(--primary);
  border-color: var(--primary);
  color: white;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.nav-icon {
  font-size: 16px;
}

/* 内容区 */
.tips-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.category-section, .city-section, .emergency-card {
  padding: 28px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border-light);
}

.section-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.section-title-wrap {
  flex: 1;
}

.section-title-wrap h2 {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 4px;
}

.section-title-wrap p {
  font-size: 13px;
  color: var(--text-muted);
  margin: 0;
}

.tip-count {
  padding: 4px 12px;
  background: var(--border-light);
  border-radius: var(--radius-full);
  font-size: 12px;
  color: var(--text-muted);
  font-weight: 500;
}

/* 贴士网格 */
.tips-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.tip-card {
  display: flex;
  gap: 14px;
  padding: 18px;
  background: #fafbfc;
  border-radius: var(--radius);
  position: relative;
  overflow: hidden;
  transition: var(--transition);
}

.tip-card:hover {
  background: white;
  box-shadow: var(--shadow);
  transform: translateY(-2px);
}

.tip-number {
  font-size: 24px;
  font-weight: 800;
  color: var(--border);
  line-height: 1;
  flex-shrink: 0;
  font-family: 'SF Mono', Monaco, monospace;
}

.tip-card:hover .tip-number {
  color: var(--primary-light);
}

.tip-body {
  flex: 1;
}

.tip-body h4 {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 6px;
  color: var(--text-primary);
}

.tip-body p {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.7;
  margin: 0;
}

.tip-indicator {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  border-radius: 0 3px 3px 0;
  opacity: 0;
  transition: var(--transition);
}

.tip-card:hover .tip-indicator {
  opacity: 1;
}

/* 城市提醒 */
.city-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 14px;
}

.city-tip-card {
  padding: 16px;
  background: #fffbeb;
  border-radius: var(--radius);
  border: 1px solid #fde68a;
  transition: var(--transition);
}

.city-tip-card:hover {
  box-shadow: 0 4px 12px rgba(245, 158, 11, 0.15);
  transform: translateY(-2px);
}

.city-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.city-avatar {
  width: 32px;
  height: 32px;
  border-radius: var(--radius);
  background: linear-gradient(135deg, #f59e0b, #d97706);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  font-weight: 700;
}

.city-name {
  font-size: 15px;
  font-weight: 600;
  color: #92400e;
}

.city-tip-text {
  font-size: 13px;
  color: #78350f;
  line-height: 1.6;
}

/* 紧急联系 */
.emergency-card {
  background: linear-gradient(135deg, #fef2f2 0%, #fff 100%);
  border: 1px solid #fecaca;
}

.emergency-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.emergency-header h3 {
  font-size: 18px;
  font-weight: 700;
  color: #991b1b;
  margin: 0;
}

.emergency-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.emergency-item {
  text-align: center;
  padding: 20px 12px;
  background: white;
  border-radius: var(--radius);
  border: 1px solid #fecaca;
}

.em-number {
  font-size: 28px;
  font-weight: 800;
  color: #dc2626;
  margin-bottom: 4px;
  font-family: 'SF Mono', Monaco, monospace;
}

.em-label {
  font-size: 13px;
  color: #7f1d1d;
}

@media (max-width: 900px) {
  .tips-grid {
    grid-template-columns: 1fr;
  }

  .emergency-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .page-header {
    padding: 28px 16px;
  }

  .page-header h1 {
    font-size: 24px;
  }

  .header-stats {
    gap: 10px;
  }

  .stat-pill {
    padding: 6px 12px;
  }

  .category-section, .city-section, .emergency-card {
    padding: 20px 16px;
  }

  .section-header {
    flex-wrap: wrap;
    gap: 12px;
  }

  .tip-count {
    margin-left: auto;
  }

  .city-grid {
    grid-template-columns: 1fr;
  }
}
</style>
