<template>
  <div class="plan-page">
    <div class="container">
      <div class="page-header text-center mb-6">
        <h1 class="text-2xl font-bold mb-1">行程规划</h1>
        <p class="text-muted">填写详细参数，生成专属穷游方案</p>
      </div>

      <div class="plan-layout">
        <div class="plan-form glass card">
          <h2 class="card-title mb-6">出行参数</h2>
          
          <form @submit.prevent="handleGenerate" class="form">
            <!-- 出发城市 -->
            <div class="form-grid">
              <div class="input-group">
                <label class="input-label">出发城市</label>
                <div class="city-input-wrapper">
                  <input 
                    v-model="form.departure" 
                    type="text" 
                    class="input" 
                    placeholder="输入出发城市，如：上海"
                    list="departure-list"
                    required
                  />
                  <datalist id="departure-list">
                    <option v-for="city in popularDepartureCities" :key="city" :value="city">{{ city }}</option>
                  </datalist>
                </div>
                <div class="quick-cities">
                  <span 
                    class="quick-city" 
                    v-for="city in popularDepartureCities.slice(0, 6)" 
                    :key="city"
                    @click="form.departure = city"
                    :class="{ active: form.departure === city }"
                  >{{ city }}</span>
                </div>
              </div>

              <!-- 目的地城市 -->
              <div class="input-group">
                <label class="input-label">目的地城市</label>
                <div class="city-input-wrapper">
                  <input 
                    v-model="form.destination" 
                    type="text" 
                    class="input" 
                    placeholder="输入目的地，如：杭州"
                    list="destination-list"
                    required
                    @input="onDestinationInput"
                  />
                  <datalist id="destination-list">
                    <option v-for="city in cities" :key="city.id" :value="city.name">{{ city.name }} - {{ city.tagline }}</option>
                  </datalist>
                </div>
                <div class="quick-cities">
                  <span 
                    class="quick-city" 
                    v-for="city in cities.slice(0, 8)" 
                    :key="city.id"
                    @click="selectDestination(city)"
                    :class="{ active: form.destination === city.name }"
                  >{{ city.name }}</span>
                </div>
              </div>

              <!-- 出发日期 -->
              <div class="input-group">
                <label class="input-label">出发日期</label>
                <input 
                  v-model="form.startDate" 
                  type="date" 
                  class="input"
                  :min="today"
                  required
                  @change="calculateDays"
                />
              </div>

              <!-- 结束日期 -->
              <div class="input-group">
                <label class="input-label">结束日期</label>
                <input 
                  v-model="form.endDate" 
                  type="date" 
                  class="input"
                  :min="form.startDate || today"
                  required
                  @change="calculateDays"
                />
              </div>

              <!-- 天数显示（自动计算） -->
              <div class="input-group" v-if="calculatedDays > 0">
                <label class="input-label">行程天数</label>
                <div class="days-display glass-sm">
                  <span class="days-number">{{ calculatedDays }}</span>
                  <span class="days-text">天{{ calculatedDays - 1 }}晚</span>
                </div>
              </div>

              <!-- 预算 -->
              <div class="input-group">
                <label class="input-label">总预算 (元)</label>
                <input 
                  v-model.number="form.budget" 
                  type="number" 
                  class="input" 
                  placeholder="建议300-2000元"
                  min="100"
                  required
                />
                <div class="budget-hint" v-if="calculatedDays > 0">
                  日均约 ¥{{ Math.round(form.budget / calculatedDays) }}
                </div>
              </div>


              <!-- 偏好标签 -->
              <div class="input-group full-width">
                <label class="input-label">偏好标签（可多选）</label>
                <div class="preference-tags">
                  <label 
                    class="tag" 
                    :class="{ active: form.preferences.includes(pref.value) }"
                    v-for="pref in preferences" 
                    :key="pref.value"
                  >
                    <input 
                      type="checkbox" 
                      :value="pref.value" 
                      v-model="form.preferences"
                      hidden
                    />
                    {{ pref.label }}
                  </label>
                </div>
              </div>
            </div>

            <div v-if="errorMsg" class="error-msg">{{ errorMsg }}</div>

            <button type="submit" class="btn btn-primary btn-lg w-full generate-btn" :disabled="generating || calculatedDays < 1">
              <svg v-if="!generating" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span v-if="!generating">智能生成行程</span>
              <span v-else class="loading-text">
                <span class="loading-dots">
                  <span>.</span><span>.</span><span>.</span>
                </span>
                {{ loadingText }}
              </span>
            </button>
          </form>

          <!-- 选中的城市预览 -->
          <div v-if="selectedCity" class="selected-city-preview mt-6">
            <div class="divider"></div>
            <div class="preview-card glass-sm">
              <div class="preview-header">
                <h3 class="preview-title">{{ selectedCity.name }}</h3>
                <span class="badge badge-primary">学生友好 {{ selectedCity.studentFriendly }}</span>
              </div>
              <p class="preview-desc text-muted">{{ selectedCity.description }}</p>
              <div class="preview-free">
                <span class="text-sm text-muted">免费景点：</span>
                <span class="free-attractions">{{ selectedCity.freeAttractions.slice(0, 5).map(a => typeof a === 'string' ? a : a.name).join('、') }}...</span>
              </div>
              <div class="preview-paid" v-if="selectedCity.paidAttractions && selectedCity.paidAttractions.length > 0">
                <span class="text-sm text-muted">付费景点：</span>
                <span class="paid-attractions">
                  {{ selectedCity.paidAttractions.slice(0, 2).map(a => a.name + ' ¥' + a.studentPrice).join('、') }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="plan-side">
          <div class="tips-card glass card mb-4">
            <h3 class="card-title mb-4"><Icon name="lightbulb" :size="18" /> 穷游小贴士</h3>
            <div class="tip-list">
              <div class="tip-item" v-for="(tip, i) in quickTips" :key="i">
                <div class="tip-icon"><Icon :name="tip.icon" :size="20" /></div>
                <div class="tip-text">{{ tip.text }}</div>
              </div>
            </div>
          </div>

          <div class="budget-card glass card">
            <h3 class="card-title mb-4"><Icon name="bar-chart" :size="18" /> 预算参考</h3>
            <div class="budget-reference">
              <div class="budget-item" v-for="ref in budgetReference" :key="ref.days">
                <div class="budget-days">{{ ref.days }}天</div>
                <div class="budget-range">
                  <span class="budget-low">¥{{ ref.min }}</span>
                  <span class="budget-sep">-</span>
                  <span class="budget-high">¥{{ ref.max }}</span>
                </div>
              </div>
            </div>
            <p class="text-xs text-muted mt-4">*以上为含往返交通的参考预算，具体以实际生成方案为准</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getCities, generatePlan } from '../utils/api'
import { usePlanStore } from '../stores/plan'
import { useUserStore } from '../stores/user'
import Icon from '../components/Icon.vue'

const router = useRouter()
const route = useRoute()
const planStore = usePlanStore()
const userStore = useUserStore()

const cities = ref([])
const generating = ref(false)
const errorMsg = ref('')
const loadingText = ref('正在检索城市数据')

// 获取今天日期 YYYY-MM-DD（使用本地时区，避免UTC偏移）
const formatDateLocal = (date) => {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}
const getTodayString = () => formatDateLocal(new Date)
const today = ref(getTodayString())

const popularDepartureCities = ['上海', '北京', '广州', '武汉', '成都', '南京', '杭州', '长沙', '郑州', '西安', '重庆', '深圳']

const form = reactive({
  departure: '上海',
  destination: '',
  startDate: '',
  endDate: '',
  budget: 800,
  comfortLevel: 'budget',
  preferences: ['free', 'food']
})

// 计算天数
const calculatedDays = computed(() => {
  if (!form.startDate || !form.endDate) return 0
  const start = new Date(form.startDate)
  const end = new Date(form.endDate)
  const diffTime = end - start
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
  return diffDays > 0 ? diffDays : 0
})

const calculateDays = () => {
  // 验证日期合法性
  if (form.startDate && form.endDate) {
    const start = new Date(form.startDate)
    const end = new Date(form.endDate)
    if (end < start) {
      errorMsg.value = '结束日期不能早于出发日期'
      form.endDate = ''
    } else {
      errorMsg.value = ''
    }
  }
}

const preferences = [
  { label: '免费景点优先', value: 'free' },
  { label: '美食探店', value: 'food' },
  { label: '历史文化', value: 'culture' },
  { label: '自然风光', value: 'nature' },
  { label: '网红打卡', value: 'photo' }
]

const quickTips = [
  { icon: 'ticket', text: '带好学生证，大部分景点半价' },
  { icon: 'train', text: '优先选择夜班火车，省住宿费' },
  { icon: 'hotel', text: '青旅不仅便宜还能认识朋友' },
  { icon: 'food', text: '大学附近美食多又便宜' },
  { icon: 'bike', text: '共享单车是市内游神器' }
]

const budgetReference = [
  { days: 2, min: 200, max: 500 },
  { days: 3, min: 350, max: 800 },
  { days: 4, min: 500, max: 1100 },
  { days: 5, min: 600, max: 1400 }
]

const loadingTexts = [
  '正在检索城市数据',
  '计算最优交通方案',
  '筛选高性价比住宿',
  '匹配免费景点资源',
  '规划每日行程路线',
  '进行预算校验优化',
  '生成完整穷游方案'
]

const selectedCity = computed(() => {
  if (!form.destination) return null
  return cities.value.find(c => c.name === form.destination)
})

const selectDestination = (city) => {
  form.destination = city.name
}

const onDestinationInput = () => {
  // 输入时可以实时匹配
}

const handleGenerate = async () => {
  errorMsg.value = ''
  
  if (!form.destination) {
    errorMsg.value = '请选择或输入目的地城市'
    return
  }
  if (calculatedDays.value < 1) {
    errorMsg.value = '请选择有效的出发和结束日期'
    return
  }
  if (calculatedDays.value > 15) {
    errorMsg.value = '行程天数不能超过15天哦'
    return
  }
  if (form.budget < 100) {
    errorMsg.value = '预算至少需要100元哦'
    return
  }

  generating.value = true
  
  // 加载文案轮播
  let textIndex = 0
  const textInterval = setInterval(() => {
    textIndex = (textIndex + 1) % loadingTexts.length
    loadingText.value = loadingTexts[textIndex]
  }, 500)

  // 组件卸载时清理定时器
  onUnmounted(() => {
    clearInterval(textInterval)
    generating.value = false
  })

  try {
    // 调用API生成行程
    const params = {
      ...form,
      days: calculatedDays.value
    }
    const res = await generatePlan(params)
    
    clearInterval(textInterval)
    
    if (res.code === 200 && res.data) {
      planStore.setParams(params)
      planStore.setResult(res.data)
      
      // 如果已登录，自动保存
      if (userStore.isLoggedIn) {
        userStore.saveTrip(res.data, params)
      }
      
      generating.value = false
      router.push('/result')
    } else {
      errorMsg.value = res.message || '生成失败，请重试'
      generating.value = false
    }
  } catch (err) {
    clearInterval(textInterval)
    errorMsg.value = '网络错误，请重试'
    generating.value = false
  }
}

// 处理URL参数
watch(() => route.query.destination, (val) => {
  if (val && cities.value.length > 0) {
    const city = cities.value.find(c => c.name === val)
    if (city) {
      form.destination = city.name
    } else {
      form.destination = val
    }
  }
})

onMounted(async () => {
  const res = await getCities()
  if (res.code === 200) {
    cities.value = res.data
  }
  
  // 处理URL参数
  if (route.query.departure) {
    form.departure = route.query.departure
  }
  // 兼容 dest 和 destination 两种参数名
  const destParam = route.query.destination || route.query.dest
  if (destParam) {
    const city = cities.value.find(c => c.name === destParam)
    form.destination = city ? city.name : destParam
  }
  if (route.query.startDate) {
    form.startDate = route.query.startDate
  }
  if (route.query.endDate) {
    form.endDate = route.query.endDate
  } else if (route.query.days) {
    const d = parseInt(route.query.days)
    if (d > 0 && form.startDate) {
      const start = new Date(form.startDate)
      const end = new Date(start)
      end.setDate(end.getDate() + d - 1)
      form.endDate = formatDateLocal(end)
    }
  }
  if (route.query.budget) {
    form.budget = parseInt(route.query.budget) || 800
  }
  
  // 设置默认日期为明天出发，3天后返回
  if (!form.startDate) {
    const start = new Date()
    start.setDate(start.getDate() + 1)
    form.startDate = formatDateLocal(start)
    const end = new Date(start)
    end.setDate(end.getDate() + 2) // 3天2晚
    form.endDate = formatDateLocal(end)
  }
  
  // 如果带了autoGenerate参数，自动生成行程
  if (route.query.autoGenerate === '1' && form.destination) {
    setTimeout(() => {
      handleGenerate()
    }, 500)
  }
})
</script>

<style scoped>
.plan-page {
  padding: 100px 0 60px;
  min-height: 100vh;
}

.plan-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 20px;
  align-items: start;
}

.plan-form {
  padding: 28px 32px;
}

.plan-form .card-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 24px;
  color: var(--text-primary);
  position: relative;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-light);
}

.plan-side .card {
  padding: 20px 22px;
}

.plan-side .card-title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 16px;
  color: var(--text-primary);
}

.page-header {
  margin-bottom: 28px;
}

.page-header h1 {
  font-size: 26px;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: -0.5px;
}

.page-header p {
  font-size: 14px;
  color: var(--text-secondary);
  margin-top: 4px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px 16px;
}

.input-group {
  display: flex;
  flex-direction: column;
}

.input-group.full-width {
  grid-column: 1 / -1;
  margin-top: 4px;
}

.city-input-wrapper {
  position: relative;
}

.quick-cities {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

.quick-city {
  padding: 4px 10px;
  font-size: 12px;
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(203, 213, 225, 0.4);
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: all 0.2s;
  color: #64748b;
}

.quick-city:hover {
  border-color: var(--primary);
  color: var(--primary-dark);
}

.quick-city.active {
  background: rgba(6, 182, 212, 0.15);
  border-color: var(--primary);
  color: var(--primary-dark);
}

.days-display {
  padding: 12px 16px;
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.days-number {
  font-size: 28px;
  font-weight: 700;
  color: var(--primary);
}

.days-text {
  font-size: 14px;
  color: #64748b;
}

.budget-hint {
  font-size: 12px;
  color: var(--secondary);
  margin-top: 6px;
}

.comfort-options {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.comfort-option {
  padding: 16px 12px;
  text-align: center;
  cursor: pointer;
  border: 2px solid transparent;
  transition: all 0.2s ease;
}

.comfort-option:hover {
  border-color: rgba(6, 182, 212, 0.3);
}

.comfort-option.active {
  border-color: var(--primary);
  background: rgba(6, 182, 212, 0.08);
}

.comfort-icon {
  font-size: 28px;
  margin-bottom: 8px;
}

.comfort-name {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 4px;
}

.comfort-desc {
  font-size: 12px;
  color: #64748b;
}

.preference-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  padding: 8px 16px;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(203, 213, 225, 0.5);
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  user-select: none;
}

.tag:hover {
  border-color: var(--primary);
}

.tag.active {
  background: rgba(6, 182, 212, 0.15);
  border-color: var(--primary);
  color: var(--primary-dark);
}

.error-msg {
  color: var(--danger);
  font-size: 14px;
  padding: 10px;
  background: rgba(239, 68, 68, 0.1);
  border-radius: 8px;
  text-align: center;
  margin-top: 16px;
}

.generate-btn {
  margin-top: 24px;
  position: relative;
  overflow: hidden;
}

.w-full {
  width: 100%;
}

.mt-4 {
  margin-top: 16px;
}

.mt-6 {
  margin-top: 24px;
}

.mb-4 {
  margin-bottom: 16px;
}

.mb-6 {
  margin-bottom: 24px;
}

.mb-8 {
  margin-bottom: 32px;
}

.loading-text {
  display: flex;
  align-items: center;
  gap: 4px;
}

.loading-dots span {
  animation: pulse 1.4s infinite;
  display: inline-block;
}

.loading-dots span:nth-child(2) {
  animation-delay: 0.2s;
}

.loading-dots span:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes pulse {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 1; }
}

.selected-city-preview {
  margin-top: 24px;
}

.preview-card {
  padding: 16px;
}

.preview-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.preview-title {
  font-size: 18px;
  font-weight: 600;
}

.preview-desc {
  font-size: 14px;
  margin-bottom: 10px;
}

.preview-free,
.preview-paid {
  font-size: 13px;
  margin-bottom: 6px;
}

.free-attractions {
  color: var(--secondary);
}

.paid-attractions {
  color: var(--accent);
}

.tip-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.tip-item {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 8px 10px;
  border-radius: 10px;
  background: rgba(248, 250, 252, 0.7);
  transition: background 0.2s;
}

.tip-item:hover {
  background: rgba(241, 245, 249, 0.9);
}

.tip-icon {
  font-size: 20px;
  flex-shrink: 0;
  margin-top: 1px;
}

.tip-text {
  font-size: 13px;
  color: #475569;
  line-height: 1.6;
}

.budget-reference {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.budget-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(248, 250, 252, 0.7);
}

.budget-item:last-child {
  border-bottom: none;
}

.budget-days {
  font-weight: 600;
  font-size: 14px;
  color: #334155;
}

.budget-range {
  font-size: 15px;
  font-weight: 700;
}

.budget-low {
  color: var(--secondary);
}

.budget-sep {
  margin: 0 6px;
  color: #cbd5e1;
}

.budget-high {
  color: var(--primary);
}

.text-xs {
  font-size: 12px;
}

@media (max-width: 900px) {
  .plan-layout {
    grid-template-columns: 1fr;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .comfort-options {
    grid-template-columns: 1fr;
  }

  .plan-form {
    padding: 20px 18px;
  }
}

@media (max-width: 500px) {
  .plan-page {
    padding: 80px 0 40px;
  }
}
</style>
