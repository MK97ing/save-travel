<template>
  <div class="profile-page">
    <div class="container">
      <!-- 未登录状态 -->
      <div v-if="!userStore.isLoggedIn" class="not-logged-in card">
        <div class="not-logged-illustration">
          <div class="illustration-circle">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
        </div>
        <h2>登录后解锁完整功能</h2>
        <p class="text-muted">登录后可以保存行程规划、查看历史记录、同步你的旅行足迹</p>
        <div class="login-benefits">
          <div class="benefit-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            <span>无限保存行程方案</span>
          </div>
          <div class="benefit-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            <span>一键复用历史行程</span>
          </div>
          <div class="benefit-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            <span>旅行足迹统计</span>
          </div>
        </div>
        <button class="btn btn-primary btn-lg" @click="showLogin = true">登录 / 注册</button>
      </div>

      <!-- 已登录状态 -->
      <template v-else>
        <!-- 用户信息卡片 -->
        <div class="profile-header card">
          <div class="profile-header-bg"></div>
          <div class="profile-info">
            <div class="avatar-wrapper">
              <div class="user-avatar">
                {{ userStore.currentUser.username.charAt(0).toUpperCase() }}
              </div>
              <div class="avatar-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
              </div>
            </div>
            <div class="user-meta">
              <h2 class="username">{{ userStore.currentUser.username }}</h2>
              <p class="join-info">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                加入省途 · {{ formatJoinDate(userStore.currentUser.createdAt) }}
              </p>
            </div>
          </div>
          <button class="logout-btn" @click="handleLogout" title="退出登录">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </button>
        </div>

        <!-- 数据统计 -->
        <div class="stats-grid">
          <div class="stat-card card" v-for="stat in stats" :key="stat.label">
            <div class="stat-icon" :style="{ background: stat.bgColor, color: stat.color }">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path :d="stat.iconPath"/>
              </svg>
            </div>
            <div class="stat-content">
              <div class="stat-value">{{ stat.value }}</div>
              <div class="stat-label">{{ stat.label }}</div>
            </div>
          </div>
        </div>

        <!-- 主要内容区 -->
        <div class="profile-content">
          <!-- 左侧：菜单导航 -->
          <div class="profile-menu card">
            <div 
              class="menu-item" 
              :class="{ active: activeTab === 'trips' }"
              @click="activeTab = 'trips'"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>我的行程</span>
              <span class="menu-badge" v-if="tripHistory.length > 0">{{ tripHistory.length }}</span>
            </div>
            <div 
              class="menu-item" 
              :class="{ active: activeTab === 'favorites' }"
              @click="activeTab = 'favorites'"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              <span>收藏城市</span>
            </div>
            <div 
              class="menu-item" 
              :class="{ active: activeTab === 'achievements' }"
              @click="activeTab = 'achievements'"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="8" r="7"/>
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
              </svg>
              <span>旅行成就</span>
            </div>
            <div class="menu-divider"></div>
            <router-link to="/plan" class="menu-item action-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19"/>
                <line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              <span>新建行程</span>
            </router-link>
            <router-link to="/tips" class="menu-item action-item">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="16" x2="12" y2="12"/>
                <line x1="12" y1="8" x2="12.01" y2="8"/>
              </svg>
              <span>避坑指南</span>
            </router-link>
            <div class="menu-item action-item danger" @click="clearHistory">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
              <span>清空历史</span>
            </div>
          </div>

          <!-- 右侧：内容区 -->
          <div class="profile-main">
            <!-- 我的行程 -->
            <div v-if="activeTab === 'trips'" class="content-panel">
              <div class="panel-header">
                <h3>我的行程</h3>
                <router-link to="/plan" class="btn btn-primary btn-sm">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                  新建行程
                </router-link>
              </div>

              <div v-if="tripHistory.length === 0" class="empty-state">
                <div class="empty-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <p>还没有规划过行程</p>
                <p class="text-muted text-sm">开始你的第一次穷游规划吧</p>
                <router-link to="/plan" class="btn btn-primary mt-4">开始规划</router-link>
              </div>

              <div v-else class="trip-list">
                <div 
                  class="trip-item card" 
                  v-for="trip in tripHistory" 
                  :key="trip.id"
                  @click="viewTrip(trip)"
                >
                  <div class="trip-route-badge" :style="{ background: getCityColor(trip.city.name) }">
                    {{ trip.city.name.charAt(0) }}
                  </div>
                  <div class="trip-info">
                    <div class="trip-route">
                      <span class="city-from">{{ trip.params.departure }}</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="route-arrow">
                        <line x1="5" y1="12" x2="19" y2="12"/>
                        <polyline points="12 5 19 12 12 19"/>
                      </svg>
                      <span class="city-to">{{ trip.city.name }}</span>
                    </div>
                    <div class="trip-meta">
                      <span class="meta-tag">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                          <line x1="16" y1="2" x2="16" y2="6"/>
                          <line x1="8" y1="2" x2="8" y2="6"/>
                          <line x1="3" y1="10" x2="21" y2="10"/>
                        </svg>
                        {{ trip.params.days }}天{{ trip.params.days - 1 }}晚
                      </span>
                      <span class="meta-tag">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                          <circle cx="12" cy="12" r="10"/>
                          <polyline points="12 6 12 12 16 14"/>
                        </svg>
                        {{ formatDate(trip.createdAt) }}
                      </span>
                    </div>
                  </div>
                  <div class="trip-budget">
                    <div class="budget-amount">¥{{ trip.params.budget }}</div>
                    <div class="budget-status" :class="trip.budgetRemaining >= 0 ? 'ok' : 'over'">
                      {{ trip.budgetRemaining >= 0 ? '结余¥' + trip.budgetRemaining : '超支¥' + Math.abs(trip.budgetRemaining) }}
                    </div>
                  </div>
                  <div class="trip-actions" @click.stop>
                    <button class="icon-action-btn" @click="reuseTrip(trip)" title="重新生成">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="23 4 23 10 17 10"/>
                        <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
                      </svg>
                    </button>
                    <button class="icon-action-btn danger" @click="deleteTrip(trip.id)" title="删除">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- 收藏城市 -->
            <div v-if="activeTab === 'favorites'" class="content-panel">
              <div class="panel-header">
                <h3>收藏城市</h3>
              </div>
              <div class="empty-state">
                <div class="empty-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                </div>
                <p>暂无收藏城市</p>
                <p class="text-muted text-sm">规划行程时可以收藏喜欢的城市</p>
              </div>
            </div>

            <!-- 旅行成就 -->
            <div v-if="activeTab === 'achievements'" class="content-panel">
              <div class="panel-header">
                <h3>旅行成就</h3>
              </div>
              <div class="achievements-grid">
                <div 
                  class="achievement-item" 
                  :class="{ unlocked: tripHistory.length > 0 }"
                  v-for="ach in achievements" 
                  :key="ach.id"
                >
                  <div class="ach-icon"><Icon :name="ach.icon" :size="36" /></div>
                  <div class="ach-name">{{ ach.name }}</div>
                  <div class="ach-desc">{{ ach.desc }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 个人设置 -->
        <div class="settings-section card">
          <h3 class="settings-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            个人设置
          </h3>
          <div class="setting-item">
            <div class="setting-label">
              <span><Icon name="pin" :size="16" /> 出发城市</span>
              <small>设置后自动填入规划表单</small>
            </div>
            <input
              v-model="departureCityInput"
              type="text"
              class="setting-input"
              placeholder="输入你的城市，如：上海"
              @blur="saveDepartureCity"
            />
            <button class="setting-save-btn" @click="saveDepartureCity">保存</button>
          </div>
          <div class="setting-saved" v-if="departureSaved">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            出发城市已保存为 {{ userStore.profile?.departureCity }}
          </div>
        </div>
      </template>
    </div>

    <AuthModal v-if="showLogin" @close="showLogin = false" @success="onLoginSuccess" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { usePlanStore } from '../stores/plan'
import AuthModal from '../components/AuthModal.vue'
import Icon from '../components/Icon.vue'

const router = useRouter()
const userStore = useUserStore()
const planStore = usePlanStore()

const showLogin = ref(false)
const activeTab = ref('trips')
const departureCityInput = ref('')
const departureSaved = ref(false)
const tripList = ref([]) // 从数据库加载的行程列表
const loadingTrips = ref(false)

onMounted(async () => {
  if (userStore.profile?.departureCity) {
    departureCityInput.value = userStore.profile.departureCity
    departureSaved.value = true
  }
  // 从数据库加载行程
  if (userStore.isLoggedIn) {
    await loadTrips()
  }
})

// 从数据库加载行程列表
const loadTrips = async () => {
  loadingTrips.value = true
  try {
    const trips = await userStore.getHistory()
    // 转换数据库格式为组件需要的格式
    tripList.value = trips.map(t => {
      const planData = typeof t.plan_data === 'string' ? JSON.parse(t.plan_data) : t.plan_data
      const planParams = typeof t.plan_params === 'string' ? JSON.parse(t.plan_params) : t.plan_params
      return {
        id: t.id,
        title: t.title,
        city: planData?.city || { name: t.destination || '未知' },
        params: planParams || planData?.params || {},
        budgetRemaining: planData?.budgetRemaining ?? 0,
        createdAt: t.created_at || t.createdAt,
        updatedAt: t.updated_at || t.updatedAt,
        // 保留完整数据用于查看详情
        _planData: planData
      }
    })
  } catch {
    tripList.value = []
  }
  loadingTrips.value = false
}

const saveDepartureCity = () => {
  if (departureCityInput.value.trim()) {
    userStore.saveProfile({ departureCity: departureCityInput.value.trim() })
    departureSaved.value = true
    setTimeout(() => { departureSaved.value = false }, 2000)
  }
}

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

const tripHistory = computed(() => {
  return tripList.value.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
})

const stats = computed(() => {
  const trips = tripHistory.value
  const cities = new Set(trips.map(t => t.city.name))
  const totalBudget = trips.reduce((sum, t) => sum + (t.params.budget || 0), 0)
  const totalDays = trips.reduce((sum, t) => sum + (t.params.days || 0), 0)
  
  return [
    {
      iconPath: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 13m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
      value: trips.length,
      label: '规划行程',
      color: '#2563eb',
      bgColor: '#eff6ff'
    },
    {
      iconPath: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z',
      value: cities.size,
      label: '探索城市',
      color: '#059669',
      bgColor: '#ecfdf5'
    },
    {
      iconPath: 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
      value: '¥' + totalBudget,
      label: '规划预算',
      color: '#d97706',
      bgColor: '#fffbeb'
    },
    {
      iconPath: 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
      value: totalDays,
      label: '旅行天数',
      color: '#0891b2',
      bgColor: '#ecfeff'
    }
  ]
})

const achievements = [
  { id: 1, icon: 'backpack', name: '初次出发', desc: '完成第一次行程规划', unlocked: true },
  { id: 2, icon: 'map', name: '城市探索者', desc: '规划3个不同城市', unlocked: false },
  { id: 3, icon: 'wallet', name: '省钱达人', desc: '累计结余超过500元', unlocked: false },
  { id: 4, icon: 'star', name: '资深穷游er', desc: '规划10次以上行程', unlocked: false },
]

const formatDate = (timestamp) => {
  if (!timestamp) return ''
  const d = new Date(timestamp)
  return `${d.getMonth() + 1}月${d.getDate()}日`
}

const formatJoinDate = (dateStr) => {
  if (!dateStr) return '最近'
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return '最近'
  return `${d.getFullYear()}年${d.getMonth() + 1}月`
}

const viewTrip = async (trip) => {
  // 如果有完整数据直接用，否则从数据库加载
  if (trip._planData) {
    planStore.setParams(trip.params)
    planStore.setResult(trip._planData)
    router.push('/result')
  } else {
    // 从数据库加载详情
    const detail = await userStore.getTripDetail(trip.id)
    if (detail) {
      planStore.setParams(detail.planParams)
      planStore.setResult(detail.planData)
      router.push('/result')
    }
  }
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

const deleteTrip = async (tripId) => {
  if (!confirm('确定要删除这个行程吗？')) return
  const success = await userStore.deleteTrip(tripId)
  if (success) {
    await loadTrips()
  } else {
    alert('删除失败，请重试')
  }
}

const clearHistory = async () => {
  if (!confirm('确定要清空所有历史行程吗？此操作不可恢复。')) return
  // 逐个删除所有行程
  const ids = tripList.value.map(t => t.id)
  for (const id of ids) {
    await userStore.deleteTrip(id)
  }
  await loadTrips()
}

const handleLogout = () => {
  if (confirm('确定要退出登录吗？')) {
    userStore.logout()
    router.push('/')
  }
}

const onLoginSuccess = async () => {
  showLogin.value = false
  await loadTrips()
}

// userStore.init() 在 App.vue 中已调用，无需重复
</script>

<style scoped>
.settings-section {
  padding: 20px 24px;
  margin-bottom: 16px;
}
.settings-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}
.setting-item {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.setting-label {
  flex-shrink: 0;
  min-width: 120px;
}
.setting-label span {
  display: block;
  font-size: 14px;
  font-weight: 500;
}
.setting-label small {
  display: block;
  font-size: 11px;
  color: var(--text-tertiary);
  margin-top: 2px;
}
.setting-input {
  flex: 1;
  min-width: 150px;
  padding: 8px 12px;
  border: 1.5px solid var(--border);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}
.setting-input:focus {
  border-color: #0369a1;
}
.setting-save-btn {
  padding: 8px 16px;
  background: #0369a1;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}
.setting-save-btn:hover { background: #0c4a6e; }
.setting-saved {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 10px;
  font-size: 13px;
  color: #059669;
  font-weight: 500;
}

.profile-page {
  padding: 80px 0 40px;
  min-height: calc(100vh - 80px);
}

/* 未登录状态 */
.not-logged-in {
  max-width: 420px;
  margin: 40px auto;
  padding: 48px 32px;
  text-align: center;
}

.not-logged-illustration {
  margin-bottom: 24px;
}

.illustration-circle {
  width: 96px;
  height: 96px;
  margin: 0 auto;
  background: var(--primary-bg);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
}

.not-logged-in h2 {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 8px;
}

.not-logged-in p {
  font-size: 14px;
  margin-bottom: 20px;
}

.login-benefits {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 28px;
  text-align: left;
  background: var(--primary-bg);
  padding: 16px 20px;
  border-radius: var(--radius);
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: var(--text-secondary);
}

.benefit-item svg {
  color: var(--success);
  flex-shrink: 0;
}

/* 用户信息头部 */
.profile-header {
  position: relative;
  padding: 32px;
  margin-bottom: 20px;
  overflow: hidden;
}

.profile-header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 100px;
  background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
}

.profile-info {
  position: relative;
  display: flex;
  align-items: flex-end;
  gap: 20px;
  padding-top: 40px;
}

.avatar-wrapper {
  position: relative;
}

.user-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: white;
  border: 4px solid white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 700;
  color: var(--primary);
}

.avatar-badge {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 24px;
  height: 24px;
  background: var(--success);
  border-radius: 50%;
  border: 2px solid white;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.user-meta {
  padding-bottom: 8px;
}

.username {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 4px;
}

.join-info {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--text-muted);
  margin: 0;
}

.logout-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.logout-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

/* 统计卡片 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 20px;
}

.stat-card {
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 14px;
}

.stat-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-value {
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
}

.stat-label {
  font-size: 13px;
  color: var(--text-muted);
}

/* 内容区布局 */
.profile-content {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 20px;
}

/* 左侧菜单 */
.profile-menu {
  padding: 12px;
  height: fit-content;
  position: sticky;
  top: 90px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: var(--radius);
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: var(--transition);
  margin-bottom: 2px;
}

.menu-item:hover {
  background: var(--primary-bg);
  color: var(--primary);
}

.menu-item.active {
  background: var(--primary);
  color: white;
}

.menu-item.action-item {
  color: var(--text-secondary);
}

.menu-item.action-item:hover {
  background: var(--primary-bg);
  color: var(--primary);
}

.menu-item.action-item.danger:hover {
  background: rgba(239, 68, 68, 0.08);
  color: var(--danger);
}

.menu-badge {
  margin-left: auto;
  background: var(--primary-bg);
  color: var(--primary);
  font-size: 12px;
  padding: 1px 8px;
  border-radius: var(--radius-full);
  font-weight: 500;
}

.menu-item.active .menu-badge {
  background: rgba(255, 255, 255, 0.2);
  color: white;
}

.menu-divider {
  height: 1px;
  background: var(--border-light);
  margin: 8px 0;
}

/* 右侧内容面板 */
.content-panel {
  background: white;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
  padding: 24px;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.panel-header h3 {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 60px 20px;
}

.empty-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 16px;
  background: var(--primary-bg);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
}

.empty-state p {
  font-size: 15px;
  font-weight: 500;
  margin-bottom: 4px;
}

.text-sm {
  font-size: 13px;
}

.mt-4 {
  margin-top: 16px;
}

/* 行程列表 */
.trip-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.trip-item {
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: var(--transition);
}

.trip-item:hover {
  box-shadow: var(--shadow-lg);
  transform: translateX(4px);
}

.trip-route-badge {
  width: 48px;
  height: 48px;
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  font-weight: 700;
  flex-shrink: 0;
}

.trip-info {
  flex: 1;
  min-width: 0;
}

.trip-route {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 6px;
}

.city-from {
  color: var(--text-secondary);
}

.route-arrow {
  color: var(--primary);
}

.city-to {
  color: var(--text-primary);
}

.trip-meta {
  display: flex;
  gap: 12px;
}

.meta-tag {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--text-muted);
}

.trip-budget {
  text-align: right;
  flex-shrink: 0;
}

.budget-amount {
  font-size: 18px;
  font-weight: 700;
  color: var(--primary);
}

.budget-status {
  font-size: 12px;
  margin-top: 2px;
}

.budget-status.ok {
  color: var(--success);
}

.budget-status.over {
  color: var(--danger);
}

.trip-actions {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}

.icon-action-btn {
  width: 34px;
  height: 34px;
  border-radius: var(--radius);
  background: var(--border-light);
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.icon-action-btn:hover {
  background: var(--primary-bg);
  color: var(--primary);
}

.icon-action-btn.danger:hover {
  background: rgba(239, 68, 68, 0.08);
  color: var(--danger);
}

/* 成就 */
.achievements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 16px;
}

.achievement-item {
  padding: 20px 16px;
  text-align: center;
  border-radius: var(--radius);
  background: var(--border-light);
  opacity: 0.5;
  transition: var(--transition);
}

.achievement-item.unlocked {
  background: white;
  border: 1px solid var(--border);
  opacity: 1;
}

.ach-icon {
  font-size: 36px;
  margin-bottom: 8px;
}

.ach-name {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 4px;
}

.ach-desc {
  font-size: 12px;
  color: var(--text-muted);
}

@media (max-width: 900px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .profile-content {
    grid-template-columns: 1fr;
  }

  .profile-menu {
    position: static;
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    padding: 8px;
  }

  .menu-item {
    flex: 1;
    justify-content: center;
    min-width: fit-content;
  }

  .menu-divider {
    display: none;
  }
}

@media (max-width: 600px) {
  .profile-header {
    padding: 24px 20px;
  }

  .profile-info {
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding-top: 50px;
  }

  .logout-btn {
    top: 12px;
    right: 12px;
    background: rgba(0, 0, 0, 0.1);
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .stat-card {
    padding: 16px;
    flex-direction: column;
    text-align: center;
  }

  .trip-item {
    flex-wrap: wrap;
  }

  .trip-budget {
    width: 100%;
    text-align: left;
    padding-left: 64px;
    margin-top: 8px;
  }

  .trip-actions {
    width: 100%;
    justify-content: flex-end;
    padding-left: 64px;
  }
}
</style>
