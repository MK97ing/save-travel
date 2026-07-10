<template>
  <div class="history-page">
    <div class="container">
      <!-- 页面头部 -->
      <div class="page-header">
        <div class="header-text">
          <h1>历史行程</h1>
          <p class="text-muted" v-if="trips.length > 0">共保存了 {{ trips.length }} 个行程规划</p>
          <p class="text-muted" v-else>登录后可以保存你的行程记录</p>
        </div>
        <div class="header-actions" v-if="userStore.isLoggedIn && trips.length > 0">
          <button class="btn btn-outline btn-sm" @click="clearAllTrips">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
            清空全部
          </button>
          <router-link to="/plan" class="btn btn-primary btn-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            新建行程
          </router-link>
        </div>
      </div>

      <!-- 未登录提示 -->
      <div v-if="!userStore.isLoggedIn" class="empty-state card">
        <div class="empty-icon">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </div>
        <h3>登录后查看历史行程</h3>
        <p class="text-muted">登录后自动保存生成的行程，随时查看和复用</p>
        <button class="btn btn-primary mt-4" @click="showLogin = true">登录 / 注册</button>
      </div>

      <!-- 空状态 -->
      <div v-else-if="trips.length === 0" class="empty-state card">
        <div class="empty-icon">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
        <h3>还没有保存过行程</h3>
        <p class="text-muted">规划一次旅行，记录你的足迹</p>
        <router-link to="/" class="btn btn-primary mt-4">开始规划</router-link>
      </div>

      <!-- 统计概览 -->
      <div v-else class="stats-overview">
        <div class="overview-card card" v-for="stat in overviewStats" :key="stat.label">
          <div class="overview-icon" :style="{ background: stat.bg, color: stat.color }">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path :d="stat.icon"/>
            </svg>
          </div>
          <div class="overview-info">
            <div class="overview-value">{{ stat.value }}</div>
            <div class="overview-label">{{ stat.label }}</div>
          </div>
        </div>
      </div>

      <!-- 行程列表 -->
      <div v-if="userStore.isLoggedIn && trips.length > 0" class="trip-list">
        <div class="trip-card card" v-for="trip in trips" :key="trip.id">
          <div class="trip-left">
            <div class="city-badge" :style="{ background: getCityColor(trip.city.name) }">
              {{ trip.city.name.charAt(0) }}
            </div>
            <div class="trip-main">
              <div class="trip-route">
                <span class="from-city">{{ trip.params.departure }}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="arrow-icon">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
                <span class="to-city">{{ trip.city.name }}</span>
              </div>
              <div class="trip-tags">
                <span class="tag-item days">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  {{ trip.params.days }}天{{ trip.params.days - 1 }}晚
                </span>
                <span class="tag-item date">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  {{ formatDate(trip.createdAt) }}
                </span>
                <span class="tag-item" v-if="trip.params.comfortLevel">
                  {{ getComfortLabel(trip.params.comfortLevel) }}
                </span>
              </div>
            </div>
          </div>

          <div class="trip-center">
            <div class="budget-display">
              <div class="budget-label">预算</div>
              <div class="budget-value">¥{{ trip.params.budget }}</div>
            </div>
            <div class="budget-result">
              <div class="result-label">预估花费</div>
              <div class="result-value" :class="trip.budgetRemaining >= 0 ? 'under' : 'over'">
                ¥{{ trip.totalEstimated }}
              </div>
            </div>
            <div class="budget-status-badge" :class="trip.budgetRemaining >= 0 ? 'ok' : 'warning'">
              {{ trip.budgetRemaining >= 0 ? '结余 ¥' + trip.budgetRemaining : '超支 ¥' + Math.abs(trip.budgetRemaining) }}
            </div>
          </div>

          <div class="trip-actions">
            <button class="action-btn view" @click="viewTrip(trip)" title="查看详情">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              查看
            </button>
            <button class="action-btn reuse" @click="reuseTrip(trip)" title="重新生成">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="23 4 23 10 17 10"/>
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
              </svg>
              复用
            </button>
            <button class="action-btn delete" @click="deleteTrip(trip.id)" title="删除">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <AuthModal v-if="showLogin" @close="showLogin = false" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { usePlanStore } from '../stores/plan'
import AuthModal from '../components/AuthModal.vue'

const router = useRouter()
const userStore = useUserStore()
const planStore = usePlanStore()

const showLogin = ref(false)

const cityColors = [
  'linear-gradient(135deg, #3b82f6, #2563eb)',
  'linear-gradient(135deg, #10b981, #059669)',
  'linear-gradient(135deg, #f59e0b, #d97706)',
  'linear-gradient(135deg, #06b6d4, #0891b2)',
  'linear-gradient(135deg, #ef4444, #dc2626)',
  'linear-gradient(135deg, #8b5cf6, #7c3aed)',
  'linear-gradient(135deg, #ec4899, #db2777)',
  'linear-gradient(135deg, #14b8a6, #0d9488)',
]

const getCityColor = (cityName) => {
  let hash = 0
  for (let i = 0; i < cityName.length; i++) {
    hash = cityName.charCodeAt(i) + ((hash << 5) - hash)
  }
  return cityColors[Math.abs(hash) % cityColors.length]
}

function safeJsonParse(str, fallback = {}) {
  try { return JSON.parse(str) } catch { return fallback }
}

const trips = computed(() => {
  if (!userStore.currentUser) return []
  const history = safeJsonParse(localStorage.getItem('shengtu_history'))
  return (history[userStore.currentUser.id] || []).sort((a, b) => b.createdAt - a.createdAt)
})

const overviewStats = computed(() => {
  const t = trips.value
  const cities = new Set(t.map(trip => trip.city.name))
  const totalBudget = t.reduce((sum, trip) => sum + (trip.params.budget || 0), 0)
  const saved = t.filter(trip => trip.budgetRemaining >= 0).reduce((sum, trip) => sum + (trip.budgetRemaining || 0), 0)
  
  return [
    {
      icon: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 13m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
      value: t.length,
      label: '总行程数',
      color: '#2563eb',
      bg: '#eff6ff'
    },
    {
      icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
      value: cities.size,
      label: '探索城市',
      color: '#059669',
      bg: '#ecfdf5'
    },
    {
      icon: 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
      value: '¥' + totalBudget.toLocaleString(),
      label: '累计预算',
      color: '#d97706',
      bg: '#fffbeb'
    },
    {
      icon: 'M9 12l2 2 4-4 M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9c2.39 0 4.68.94 6.36 2.64',
      value: '¥' + saved,
      label: '累计结余',
      color: '#0891b2',
      bg: '#ecfeff'
    }
  ]
})

const getComfortLabel = (level) => {
  const labels = {
    budget: '极限穷游',
    standard: '标准穷游',
    comfortable: '舒适穷游'
  }
  return labels[level] || '穷游'
}

const formatDate = (ts) => {
  const d = new Date(ts)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
}

const viewTrip = (trip) => {
  planStore.setParams(trip.params)
  planStore.setResult(trip)
  router.push('/result')
}

const reuseTrip = (trip) => {
  const start = new Date()
  start.setDate(start.getDate() + 1)
  const end = new Date(start)
  end.setDate(end.getDate() + trip.params.days - 1)
  const fmt = (d) => d.toISOString().split('T')[0]
  
  router.push({
    path: '/plan',
    query: {
      departure: trip.params.departure,
      destination: trip.city.name,
      days: trip.params.days,
      budget: trip.params.budget,
      startDate: fmt(start),
      endDate: fmt(end)
    }
  })
}

const deleteTrip = (id) => {
  if (!confirm('确定删除这个行程吗？')) return
  if (!userStore.currentUser) return
  const history = safeJsonParse(localStorage.getItem('shengtu_history'))
  history[userStore.currentUser.id] = history[userStore.currentUser.id].filter(t => t.id !== id)
  localStorage.setItem('shengtu_history', JSON.stringify(history))
}

const clearAllTrips = () => {
  if (!confirm('确定要清空所有历史行程吗？此操作不可恢复。')) return
  if (!userStore.currentUser) return
  const history = safeJsonParse(localStorage.getItem('shengtu_history'))
  history[userStore.currentUser.id] = []
  localStorage.setItem('shengtu_history', JSON.stringify(history))
}
</script>

<style scoped>
.history-page {
  padding: 80px 0 40px;
  min-height: calc(100vh - 80px);
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.page-header h1 {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 4px;
}

.text-muted {
  color: var(--text-muted);
  font-size: 14px;
}

.header-actions {
  display: flex;
  gap: 10px;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 64px 40px;
  max-width: 440px;
  margin: 20px auto;
}

.empty-icon {
  width: 96px;
  height: 96px;
  margin: 0 auto 20px;
  background: var(--primary-bg);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
}

.empty-state h3 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 8px;
}

.empty-state p {
  font-size: 14px;
}

.mt-4 {
  margin-top: 20px;
}

/* 统计概览 */
.stats-overview {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.overview-card {
  padding: 18px 20px;
  display: flex;
  align-items: center;
  gap: 14px;
}

.overview-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.overview-value {
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
}

.overview-label {
  font-size: 13px;
  color: var(--text-muted);
}

/* 行程列表 */
.trip-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.trip-card {
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  transition: var(--transition);
}

.trip-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

.trip-left {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
  min-width: 0;
}

.city-badge {
  width: 52px;
  height: 52px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 22px;
  font-weight: 700;
  flex-shrink: 0;
}

.trip-main {
  min-width: 0;
}

.trip-route {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 17px;
  font-weight: 600;
  margin-bottom: 8px;
}

.from-city {
  color: var(--text-secondary);
}

.arrow-icon {
  color: var(--primary);
}

.to-city {
  color: var(--text-primary);
}

.trip-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tag-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  font-size: 12px;
  color: var(--text-muted);
  background: var(--border-light);
  border-radius: var(--radius-full);
}

.tag-item.days {
  background: #eff6ff;
  color: var(--primary-dark);
}

.trip-center {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-shrink: 0;
}

.budget-display, .budget-result {
  text-align: center;
}

.budget-label, .result-label {
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 2px;
}

.budget-value {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
}

.result-value {
  font-size: 20px;
  font-weight: 700;
}

.result-value.under {
  color: var(--success);
}

.result-value.over {
  color: var(--danger);
}

.budget-status-badge {
  padding: 6px 14px;
  border-radius: var(--radius-full);
  font-size: 13px;
  font-weight: 500;
}

.budget-status-badge.ok {
  background: rgba(16, 185, 129, 0.1);
  color: var(--success);
}

.budget-status-badge.warning {
  background: rgba(239, 68, 68, 0.08);
  color: var(--danger);
}

.trip-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 14px;
  border: 1px solid var(--border);
  background: white;
  border-radius: var(--radius);
  font-size: 13px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: var(--transition);
}

.action-btn:hover {
  border-color: var(--primary-light);
  color: var(--primary);
  background: var(--primary-bg);
}

.action-btn.view {
  background: var(--primary-bg);
  border-color: #bfdbfe;
  color: var(--primary-dark);
}

.action-btn.view:hover {
  background: #dbeafe;
}

.action-btn.reuse {
  background: rgba(16, 185, 129, 0.08);
  border-color: #a7f3d0;
  color: var(--success);
}

.action-btn.reuse:hover {
  background: rgba(16, 185, 129, 0.15);
}

.action-btn.delete {
  padding: 8px 10px;
  color: var(--danger);
  border-color: #fecaca;
}

.action-btn.delete:hover {
  background: rgba(239, 68, 68, 0.08);
  border-color: #fca5a5;
}

@media (max-width: 900px) {
  .stats-overview {
    grid-template-columns: repeat(2, 1fr);
  }

  .trip-card {
    flex-wrap: wrap;
    gap: 16px;
  }

  .trip-center {
    order: 3;
    width: 100%;
    justify-content: flex-start;
    padding-top: 12px;
    border-top: 1px solid var(--border-light);
  }

  .trip-actions {
    margin-left: auto;
  }
}

@media (max-width: 600px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .stats-overview {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .overview-card {
    padding: 14px;
  }

  .trip-card {
    padding: 16px;
  }

  .trip-left {
    width: 100%;
  }

  .trip-center {
    gap: 16px;
    flex-wrap: wrap;
  }

  .trip-actions {
    width: 100%;
    justify-content: flex-end;
  }

  .action-btn span {
    display: none;
  }

  .action-btn {
    padding: 8px 10px;
  }
}
</style>
