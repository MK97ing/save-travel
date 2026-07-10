<template>
  <div class="home-page">
    <!-- Hero区域 -->
    <div class="hero-section">
      <div class="hero-bg"></div>
      <div class="container hero-container">
        <div class="hero-text">
          <h1 class="hero-title">探索目的地</h1>
          <p class="hero-subtitle">{{ cities.length }} 个城市攻略 · 真实景点票价 · 学生穷游首选</p>
        </div>
        <div class="hero-actions">
          <button class="hero-btn hero-btn-primary" @click="$router.push('/plan')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            开始规划行程
          </button>
          <button class="hero-btn hero-btn-secondary" @click="scrollToCities">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            浏览城市
          </button>
        </div>
        <!-- 快捷统计 -->
        <div class="hero-stats">
          <div class="hero-stat">
            <span class="hero-stat-num">{{ cities.length }}</span>
            <span class="hero-stat-label">城市</span>
          </div>
          <div class="hero-stat">
            <span class="hero-stat-num">{{ totalFreeAttractions }}</span>
            <span class="hero-stat-label">免费景点</span>
          </div>
          <div class="hero-stat">
            <span class="hero-stat-num">{{ totalPaidAttractions }}</span>
            <span class="hero-stat-label">付费景点</span>
          </div>
          <div class="hero-stat">
            <span class="hero-stat-num">{{ totalFoods }}</span>
            <span class="hero-stat-label">美食推荐</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 目的地探索 -->
    <div class="section container" ref="citiesSection">
      <div class="section-header-row">
        <h2 class="section-title">目的地探索</h2>
        <div class="city-search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input 
            v-model="citySearch" 
            type="text" 
            placeholder="搜索城市名..." 
            class="city-search-input"
          />
        </div>
      </div>
      <div class="city-stats-bar">
        <span>共 {{ filteredCities.length }} 个城市</span>
        <span>·</span>
        <span>景点票价参考各景区官方票价</span>
        <span>·</span>
        <span>交通为12306高铁参考价</span>
      </div>

      <!-- 省份筛选 -->
      <div class="province-filter" v-if="provinces.length > 1">
        <span class="province-tag" :class="{ active: selectedProvince === '全部' }" @click="selectedProvince = '全部'">全部</span>
        <span class="province-tag" v-for="p in provinces" :key="p" :class="{ active: selectedProvince === p }" @click="selectedProvince = p">{{ p }}</span>
      </div>

      <div class="cities-grid">
        <div 
          class="city-card card" 
          v-for="city in filteredCities" 
          :key="city.id"
          @click="goToPlan(city)"
        >
          <div class="city-card-top">
            <div class="city-price-badge">住宿 ¥{{ city.hostelPrice.min }}起</div>
            <div class="student-score" :title="'学生友好度' + city.studentFriendly + '%'">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              {{ city.studentFriendly }}
            </div>
          </div>
          <h3 class="city-name">{{ city.name }}</h3>
          <p class="city-tagline">{{ city.tagline }}</p>
          <div class="city-meta-row">
            <span class="meta-free">{{ city.freeAttractions.length }}个免费景点</span>
            <span class="meta-paid" v-if="city.paidAttractions.length">{{ city.paidAttractions.length }}个付费景点</span>
          </div>
          <div class="city-tags">
            <span class="mini-tag" v-for="attr in city.freeAttractions.slice(0, 2)" :key="typeof attr === 'string' ? attr : (attr.name || attr)">{{ (typeof attr === 'string' ? attr : (attr.name || '')).slice(0, 8) }}{{ (typeof attr === 'string' ? attr : (attr.name || '')).length > 8 ? '...' : '' }}</span>
          </div>
          <div class="city-card-footer">
            <span class="goto-plan-text">去规划 →</span>
          </div>
        </div>
      </div>
      <div v-if="filteredCities.length === 0" class="no-city-found">
        <p>未找到"{{ citySearch }}"，你仍可在行程规划页手动输入任意城市名</p>
      </div>
    </div>

    <!-- 穷游贴士 -->
    <div class="section container">
      <h2 class="section-title">穷游必备贴士</h2>
      <div class="tips-grid">
        <div class="tip-card card" v-for="tip in tips" :key="tip.title">
          <div class="tip-icon"><Icon :name="tip.icon" :size="28" /></div>
          <div class="tip-content">
            <h4>{{ tip.title }}</h4>
            <p>{{ tip.content }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getCities } from '../utils/api'
import Icon from '../components/Icon.vue'

const router = useRouter()
const cities = ref([])
const citySearch = ref('')
const selectedProvince = ref('全部')
const citiesSection = ref(null)

// 统计
const totalFreeAttractions = computed(() => cities.value.reduce((s, c) => s + (c.freeAttractions?.length || 0), 0))
const totalPaidAttractions = computed(() => cities.value.reduce((s, c) => s + (c.paidAttractions?.length || 0), 0))
const totalFoods = computed(() => cities.value.reduce((s, c) => s + (c.foodRecommend?.length || 0), 0))

// 省份列表
const provinces = computed(() => {
  const set = new Set(cities.value.map(c => c.province))
  return [...set].sort()
})

// 城市搜索过滤
const filteredCities = computed(() => {
  let list = cities.value
  if (selectedProvince.value !== '全部') {
    list = list.filter(c => c.province === selectedProvince.value)
  }
  if (citySearch.value.trim()) {
    const keyword = citySearch.value.trim().toLowerCase()
    list = list.filter(c => 
      c.name.includes(keyword) || 
      c.province.includes(keyword) || 
      c.tagline.includes(keyword)
    )
  }
  return list
})

const tips = [
  { icon: 'ticket', title: '门票提前买', content: '大部分景点可在线购票享优惠，热门景点需提前在官方公众号或小程序预约，别跑空' },
  { icon: 'hotel', title: '住宿提前订', content: '经济酒店/连锁酒店建议提前1-2周在携程/美团预订，节假日/暑期价格翻倍，优先选近地铁、评分4.5以上的' },
  { icon: 'train', title: '交通选夜班', content: '夜班火车/高铁可以省一晚住宿费，市内优先地铁公交，短途共享单车更方便' },
  { icon: 'food', title: '吃在大学边', content: '大学周边、老城区的小店便宜又正宗，尽量避开景区门口的餐厅' },
  { icon: 'smartphone', title: '提前预约', content: '博物馆、高校、热门免费景点很多需要提前在公众号预约，别跑空' },
  { icon: 'x-circle', title: '拒绝黑导黑车', content: '火车站、景区门口主动搭讪的一日游、低价票基本都是坑，正规渠道购票' }
]

const scrollToCities = () => {
  citiesSection.value?.scrollIntoView({ behavior: 'smooth' })
}

const goToPlan = (city) => {
  router.push({ path: '/plan', query: { dest: city.name } })
}

onMounted(async () => {
  const res = await getCities()
  if (res.code === 200) {
    cities.value = res.data
  }
})
</script>

<style scoped>
.home-page {
  min-height: 100vh;
}

/* Hero区域 */
.hero-section {
  position: relative;
  padding: 80px 0 60px;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: linear-gradient(180deg, rgba(41, 151, 255, 0.06) 0%, var(--bg) 60%);
  z-index: -1;
}

.hero-bg::before {
  content: '';
  position: absolute;
  top: -100px;
  right: -100px;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(41, 151, 255, 0.1) 0%, transparent 70%);
  border-radius: 50%;
}

.hero-bg::after {
  content: '';
  position: absolute;
  bottom: -50px;
  left: -100px;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(90, 200, 250, 0.06) 0%, transparent 70%);
  border-radius: 50%;
}

.hero-container {
  max-width: 900px;
  text-align: center;
}

.hero-text {
  margin-bottom: 32px;
}

.hero-title {
  font-size: 40px;
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 8px;
  letter-spacing: -1px;
}

.hero-subtitle {
  font-size: 16px;
  color: var(--text-secondary);
}

.hero-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 40px;
}

.hero-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 32px;
  border-radius: var(--radius);
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  border: none;
}

.hero-btn-primary {
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  color: white;
  box-shadow: 0 4px 16px rgba(41, 151, 255, 0.25);
}

.hero-btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 24px rgba(41, 151, 255, 0.3);
}

.hero-btn-secondary {
  background: white;
  color: var(--text-primary);
  border: 1px solid var(--border);
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.hero-btn-secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0,0,0,0.1);
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 40px;
}

.hero-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.hero-stat-num {
  font-size: 28px;
  font-weight: 800;
  color: var(--primary);
}

.hero-stat-label {
  font-size: 13px;
  color: var(--text-secondary);
  margin-top: 2px;
}

/* 目的地探索 */
.section {
  padding: 40px 0;
}

.section-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 12px;
}

.section-title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 0;
  color: var(--text-primary);
}

.city-search-box {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background: white;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  min-width: 220px;
  transition: var(--transition);
}

.city-search-box:focus-within {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.city-search-box svg {
  color: var(--text-muted);
  flex-shrink: 0;
}

.city-search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  background: transparent;
  color: var(--text-primary);
}

.city-search-input::placeholder {
  color: var(--text-muted);
}

.city-stats-bar {
  display: flex;
  gap: 10px;
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.province-filter {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.province-tag {
  padding: 4px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-full);
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: var(--transition);
  user-select: none;
  background: white;
}

.province-tag:hover {
  border-color: var(--primary-light);
  color: var(--primary);
}

.province-tag.active {
  background: var(--primary);
  border-color: var(--primary);
  color: white;
}

.cities-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}

.city-card {
  padding: 20px;
  cursor: pointer;
  transition: var(--transition);
  position: relative;
}

.city-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.city-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 10px;
}

.city-price-badge {
  padding: 3px 10px;
  background: rgba(16, 185, 129, 0.1);
  color: #059669;
  font-size: 12px;
  font-weight: 600;
  border-radius: var(--radius-full);
}

.student-score {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 12px;
  font-weight: 600;
  color: #f59e0b;
}

.city-name {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 4px;
}

.city-tagline {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 10px;
  line-height: 1.4;
}

.city-meta-row {
  display: flex;
  gap: 10px;
  font-size: 12px;
  margin-bottom: 10px;
}

.meta-free {
  color: var(--success);
  font-weight: 500;
}

.meta-paid {
  color: var(--warning);
  font-weight: 500;
}

.city-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.mini-tag {
  font-size: 11px;
  padding: 2px 8px;
  background: var(--primary-bg);
  color: var(--primary-dark);
  border-radius: 4px;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.city-card-footer {
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--border);
}

.goto-plan-text {
  font-size: 13px;
  font-weight: 600;
  color: var(--primary);
}

.city-card:hover .goto-plan-text {
  color: var(--primary-dark);
}

.no-city-found {
  text-align: center;
  padding: 40px 20px;
  color: var(--text-muted);
  font-size: 14px;
}

/* 贴士 */
.tips-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
  margin-top: 20px;
}

.tip-card {
  padding: 20px;
  display: flex;
  gap: 14px;
}

.tip-icon {
  font-size: 28px;
  flex-shrink: 0;
}

.tip-content h4 {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 4px;
  color: var(--text-primary);
}

.tip-content p {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
}

@media (max-width: 768px) {
  .hero-section {
    padding: 80px 0 40px;
  }

  .hero-title {
    font-size: 28px;
  }

  .hero-actions {
    flex-direction: column;
    align-items: center;
  }

  .hero-stats {
    gap: 24px;
  }

  .cities-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 500px) {
  .cities-grid {
    grid-template-columns: 1fr;
  }
}
</style>
