<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="nav-container">
      <router-link to="/" class="logo" @click="scrollToTop">
        <svg class="logo-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M3 12L21 3L13.5 21L10.5 13.5L3 12Z" fill="var(--primary)" />
          <path d="M10.5 13.5L21 3" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
        <span class="logo-text">省途</span>
      </router-link>

      <div class="nav-links">
        <router-link to="/" class="nav-link" :class="{ active: $route.path === '/' }">首页</router-link>
        <router-link to="/plan" class="nav-link" :class="{ active: $route.path === '/plan' }">行程规划</router-link>
        <router-link to="/my" class="nav-link" :class="{ active: $route.path === '/my' }">我的</router-link>
      </div>

      <div class="nav-actions">
        <template v-if="userStore.isLoggedIn">
          <div class="user-dropdown" @click="toggleUserMenu">
            <div class="user-avatar">
              {{ userStore.currentUser.username.charAt(0).toUpperCase() }}
            </div>
            <span class="user-name">{{ userStore.currentUser.username }}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
            <div class="dropdown-menu" v-if="showUserMenu" @click.stop>
              <router-link to="/my" class="dropdown-item" @click="showUserMenu = false">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                个人中心
              </router-link>
              <div class="dropdown-divider"></div>
              <div class="dropdown-item dropdown-danger" @click="handleLogout">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                退出登录
              </div>
            </div>
          </div>
        </template>
        <template v-else>
          <button class="nav-login-btn" @click="showAuthModal = true">登录</button>
        </template>
      </div>

      <button class="mobile-menu-btn" @click="mobileMenuOpen = !mobileMenuOpen">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <template v-if="!mobileMenuOpen">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </template>
          <template v-else>
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </template>
        </svg>
      </button>
    </div>

    <div class="mobile-menu" v-if="mobileMenuOpen">
      <router-link to="/" class="mobile-link" @click="mobileMenuOpen = false">首页</router-link>
      <router-link to="/plan" class="mobile-link" @click="mobileMenuOpen = false">行程规划</router-link>
      <router-link to="/my" class="mobile-link" @click="mobileMenuOpen = false">我的</router-link>
      <div class="mobile-divider"></div>
      <template v-if="userStore.isLoggedIn">
        <span class="mobile-user">{{ userStore.currentUser.username }}</span>
        <button class="btn btn-outline btn-sm w-full mt-2" @click="handleLogout">退出登录</button>
      </template>
      <template v-else>
        <button class="btn btn-primary btn-sm w-full" @click="showAuthModal = true; mobileMenuOpen = false">登录</button>
      </template>
    </div>
  </nav>

  <AuthModal v-if="showAuthModal" @close="showAuthModal = false" @success="onAuthSuccess" />
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/user'
import { usePlanStore } from '../stores/plan'
import AuthModal from './AuthModal.vue'

const router = useRouter()
const userStore = useUserStore()
const planStore = usePlanStore()

const isScrolled = ref(false)
const showAuthModal = ref(false)
const showUserMenu = ref(false)
const mobileMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 10
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
}

const handleClickOutside = (e) => {
  if (showUserMenu.value && !e.target.closest('.user-dropdown')) {
    showUserMenu.value = false
  }
}

const handleLogout = () => {
  userStore.logout()
  showUserMenu.value = false
  mobileMenuOpen.value = false
  router.push('/')
}

const onAuthSuccess = () => {
  showAuthModal.value = false
  if (planStore.currentPlan) {
    userStore.saveTrip(planStore.currentPlan)
  }
}

const showAuthModalFromEvent = () => {
  showAuthModal.value = true
}

onMounted(() => {
  userStore.init()
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('click', handleClickOutside)
  window.addEventListener('show-auth-modal', showAuthModalFromEvent)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('click', handleClickOutside)
  window.removeEventListener('show-auth-modal', showAuthModalFromEvent)
})
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 44px;
  background: rgba(245, 245, 247, 0.8);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border-bottom: 0.5px solid rgba(0, 0, 0, 0.08);
  transition: background 0.3s, border-color 0.3s;
}

.navbar.scrolled {
  background: rgba(245, 245, 247, 0.92);
  border-bottom-color: rgba(0, 0, 0, 0.12);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  height: 44px;
  gap: 20px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  flex-shrink: 0;
}

.logo-icon {
  flex-shrink: 0;
}

.logo-text {
  font-size: 17px;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.02em;
}

.nav-links {
  display: flex;
  gap: 0;
  flex: 1;
}

.nav-link {
  padding: 6px 14px;
  border-radius: 980px;
  text-decoration: none;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 500;
  transition: var(--transition);
  letter-spacing: -0.01em;
}

.nav-link:hover {
  color: var(--text-primary);
  background: rgba(0, 0, 0, 0.04);
}

.nav-link.active {
  color: var(--primary);
  background: var(--primary-bg);
  font-weight: 600;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.nav-login-btn {
  padding: 5px 16px;
  border-radius: 980px;
  background: var(--primary);
  color: white;
  font-size: 13px;
  font-weight: 600;
  transition: var(--transition);
  letter-spacing: -0.01em;
}

.nav-login-btn:hover {
  background: var(--primary-dark);
  transform: scale(1.03);
}

.nav-login-btn:active {
  transform: scale(0.97);
}

.user-dropdown {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 12px 3px 3px;
  border-radius: 980px;
  cursor: pointer;
  transition: var(--transition);
  position: relative;
}

.user-dropdown:hover {
  background: rgba(0, 0, 0, 0.04);
}

.user-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 12px;
  letter-spacing: -0.01em;
}

.user-name {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
  letter-spacing: -0.01em;
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  min-width: 160px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  border-radius: var(--radius);
  box-shadow: var(--shadow-xl);
  border: 1px solid rgba(0, 0, 0, 0.08);
  padding: 6px;
  animation: dropdownIn 0.2s cubic-bezier(0.25, 0.1, 0.25, 1);
}

@keyframes dropdownIn {
  from { opacity: 0; transform: translateY(-6px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: var(--transition);
}

.dropdown-item:hover {
  background: var(--primary-bg);
  color: var(--primary);
}

.dropdown-danger {
  color: var(--danger);
}

.dropdown-danger:hover {
  background: rgba(255, 59, 48, 0.08);
  color: var(--danger);
}

.dropdown-divider {
  height: 0.5px;
  background: rgba(0, 0, 0, 0.08);
  margin: 4px 8px;
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  color: var(--text-primary);
  border-radius: var(--radius-sm);
}

.mobile-menu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  padding: 12px 16px;
  border-bottom: 0.5px solid rgba(0, 0, 0, 0.08);
}

.mobile-link {
  display: block;
  padding: 10px 16px;
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 15px;
  font-weight: 500;
  transition: var(--transition);
}

.mobile-link:hover {
  background: rgba(0, 0, 0, 0.04);
  color: var(--text-primary);
}

.mobile-divider {
  height: 0.5px;
  background: rgba(0, 0, 0, 0.08);
  margin: 8px 0;
}

.mobile-user {
  display: block;
  padding: 8px 16px;
  font-size: 13px;
  color: var(--text-muted);
}

.w-full { width: 100%; }
.mt-2 { margin-top: 8px; }

@media (max-width: 900px) {
  .nav-links {
    display: none;
  }

  .user-dropdown .user-name {
    display: none;
  }

  .mobile-menu-btn {
    display: flex;
  }

  .mobile-menu {
    display: block;
  }
}

@media (max-width: 500px) {
  .nav-container {
    padding: 0 16px;
    gap: 12px;
  }
}
</style>