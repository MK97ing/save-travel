import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const API_BASE = '' // 使用相对路径，通过 Vite proxy 转发到后端

export const useUserStore = defineStore('user', () => {
  const currentUser = ref(null)
  const token = ref(localStorage.getItem('shengtu_token') || '')
  const isLoggedIn = computed(() => !!currentUser.value && !!token.value)

  // 初始化：从 localStorage 恢复，并验证 token 是否有效
  const init = async () => {
    const savedToken = localStorage.getItem('shengtu_token')
    const savedUser = localStorage.getItem('shengtu_user')
    if (savedToken && savedUser) {
      try {
        token.value = savedToken
        currentUser.value = JSON.parse(savedUser)
        // 验证 token 是否仍然有效
        const res = await fetch(`${API_BASE}/api/auth/profile`, {
          headers: { Authorization: `Bearer ${savedToken}` }
        })
        if (res.ok) {
          const data = await res.json()
          if (data.code === 200) {
            currentUser.value = { ...currentUser.value, ...data.data }
            return
          }
        }
      } catch {
        // 后端不可用时，允许使用缓存的登录状态
        return
      }
      // token 无效
      logout()
    }
  }

  // 注册
  const register = async (username, password) => {
    if (!username || !password) {
      return { success: false, message: '请填写用户名和密码' }
    }
    if (username.length < 2) {
      return { success: false, message: '用户名至少2个字符' }
    }
    if (password.length < 6) {
      return { success: false, message: '密码至少8个字符' }
    }

    try {
      const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      const data = await res.json()

      if (data.code === 200) {
        setLogin(data.data)
        return { success: true, message: '注册成功' }
      }
      return { success: false, message: data.message || '注册失败' }
    } catch (err) {
      return { success: false, message: '网络错误，请重试' }
    }
  }

  // 登录
  const login = async (username, password) => {
    if (!username || !password) {
      return { success: false, message: '请填写用户名和密码' }
    }

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      const data = await res.json()

      if (data.code === 200) {
        setLogin(data.data)
        return { success: true, message: '登录成功' }
      }
      return { success: false, message: data.message || '登录失败' }
    } catch (err) {
      return { success: false, message: '网络错误，请重试' }
    }
  }

  // 设置登录状态（shengtu_user 中不存 token，避免重复存储）
  const setLogin = (userData) => {
    const { token: t, ...userWithoutToken } = userData
    currentUser.value = userData
    token.value = t
    localStorage.setItem('shengtu_token', t)
    localStorage.setItem('shengtu_user', JSON.stringify(userWithoutToken))
  }

  // 登出
  const logout = () => {
    currentUser.value = null
    token.value = ''
    localStorage.removeItem('shengtu_token')
    localStorage.removeItem('shengtu_user')
  }

  // 获取认证 headers
  const authHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token.value}`
  })

  // 保存行程到数据库
  const saveTrip = async (planData, planParams) => {
    if (!isLoggedIn.value) return false

    try {
      const title = planData?.city?.name
        ? `${planData.params?.departure || ''} → ${planData.city.name} 穷游攻略`
        : '未命名行程'

      const res = await fetch(`${API_BASE}/api/trips`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ planData, planParams, title })
      })
      const data = await res.json()
      return data.code === 200
    } catch {
      return false
    }
  }

  // 获取历史行程列表
  const getHistory = async () => {
    if (!isLoggedIn.value) return []
    try {
      const res = await fetch(`${API_BASE}/api/trips`, { headers: authHeaders() })
      const data = await res.json()
      if (data.code === 200) {
        return data.data
      }
      return []
    } catch {
      return []
    }
  }

  // 获取单个行程详情
  const getTripDetail = async (tripId) => {
    try {
      const res = await fetch(`${API_BASE}/api/trips/${tripId}`, { headers: authHeaders() })
      const data = await res.json()
      if (data.code === 200) return data.data
      return null
    } catch {
      return null
    }
  }

  // 删除行程
  const deleteTrip = async (tripId) => {
    try {
      const res = await fetch(`${API_BASE}/api/trips/${tripId}`, {
        method: 'DELETE',
        headers: authHeaders()
      })
      const data = await res.json()
      return data.code === 200
    } catch {
      return false
    }
  }

  // 用户资料（从数据库 profile）
  const profile = computed(() => {
    if (!currentUser.value) return null
    return {
      id: currentUser.value.id,
      username: currentUser.value.username,
      nickname: currentUser.value.nickname,
      departureCity: currentUser.value.departureCity || ''
    }
  })

  // 保存资料
  const saveProfile = async (data) => {
    if (!isLoggedIn.value) return false
    try {
      const res = await fetch(`${API_BASE}/api/auth/profile`, {
        method: 'PUT',
        headers: authHeaders(),
        body: JSON.stringify(data)
      })
      // 保存成功后更新本地状态
      if (res.ok) {
        if (data.departureCity) {
          currentUser.value = { ...currentUser.value, departureCity: data.departureCity }
          localStorage.setItem('shengtu_user', JSON.stringify(currentUser.value))
        }
      }
      return res.ok
    } catch {
      return false
    }
  }

  return {
    currentUser,
    token,
    isLoggedIn,
    profile,
    init,
    register,
    login,
    logout,
    saveProfile,
    saveTrip,
    getHistory,
    getTripDetail,
    deleteTrip
  }
})
