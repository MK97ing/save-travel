import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue')
  },
  {
    path: '/plan',
    name: 'Plan',
    component: () => import('../views/Plan.vue')
  },
  {
    path: '/result',
    name: 'Result',
    component: () => import('../views/Result.vue')
  },
  {
    path: '/my',
    name: 'Profile',
    component: () => import('../views/Profile.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/history',
    redirect: '/my'
  },
  {
    path: '/home',
    redirect: '/'
  },
  {
    path: '/tips',
    redirect: '/'
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

// 路由守卫：需登录页面重定向到首页
let userStore = null
async function getUserStore() {
  if (!userStore) {
    const { useUserStore } = await import('../stores/user')
    userStore = useUserStore()
  }
  return userStore
}

router.beforeEach(async (to) => {
  if (to.meta.requiresAuth) {
    const store = await getUserStore()
    if (!store.isLoggedIn) {
      return { path: '/' }
    }
  }
})

export default router
