<template>
  <Teleport to="body">
    <div class="modal-overlay" @click.self="$emit('close')">
      <div class="modal glass animate-fade-in">
        <button class="close-btn" @click="$emit('close')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div class="modal-header">
          <h2 class="text-2xl font-bold gradient-text">{{ isLogin ? '欢迎回来' : '加入省途' }}</h2>
          <p class="text-muted text-sm mt-2">{{ isLogin ? '登录保存你的行程' : '注册账号，开启穷游之旅' }}</p>
        </div>

        <form @submit.prevent="handleSubmit" class="form">
          <div class="input-group">
            <label class="input-label">用户名</label>
            <input 
              v-model="form.username" 
              type="text" 
              class="input" 
              placeholder="请输入用户名（至少3个字符）"
              :disabled="loading"
            />
          </div>

          <div class="input-group">
            <label class="input-label">密码</label>
            <input 
              v-model="form.password" 
              type="password" 
              class="input" 
              placeholder="请输入密码（至少6个字符）"
              :disabled="loading"
            />
          </div>

          <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>

          <button type="submit" class="btn btn-primary btn-lg w-full" :disabled="loading">
            <span v-if="!loading">{{ isLogin ? '登录' : '注册' }}</span>
            <span v-else>处理中...</span>
          </button>
        </form>

        <div class="switch-mode">
          <span class="text-muted text-sm">{{ isLogin ? '还没有账号？' : '已有账号？' }}</span>
          <button class="switch-btn" @click="toggleMode" :disabled="loading">
            {{ isLogin ? '立即注册' : '去登录' }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useUserStore } from '../stores/user'

const emit = defineEmits(['close', 'success'])

const userStore = useUserStore()
const isLogin = ref(true)
const loading = ref(false)
const errorMsg = ref('')

const form = reactive({
  username: '',
  password: ''
})

const toggleMode = () => {
  isLogin.value = !isLogin.value
  errorMsg.value = ''
}

const handleSubmit = async () => {
  errorMsg.value = ''
  loading.value = true

  try {
    let result
    if (isLogin.value) {
      result = await userStore.login(form.username, form.password)
    } else {
      result = await userStore.register(form.username, form.password)
    }

    loading.value = false

    if (result.success) {
      emit('success')
    } else {
      errorMsg.value = result.message
    }
  } catch {
    loading.value = false
    errorMsg.value = '网络错误，请重试'
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal {
  width: 100%;
  max-width: 400px;
  padding: 32px;
  position: relative;
}

.close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  color: #94a3b8;
  border-radius: 8px;
  transition: all 0.2s;
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.05);
  color: #475569;
}

.modal-header {
  text-align: center;
  margin-bottom: 28px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.error-msg {
  color: var(--danger);
  font-size: 14px;
  text-align: center;
  padding: 8px;
  background: rgba(239, 68, 68, 0.1);
  border-radius: 8px;
}

.w-full {
  width: 100%;
}

.mt-2 {
  margin-top: 8px;
}

.switch-mode {
  text-align: center;
  margin-top: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.switch-btn {
  background: none;
  border: none;
  color: var(--primary);
  font-weight: 500;
  cursor: pointer;
  font-size: 14px;
  padding: 4px 8px;
  border-radius: 6px;
}

.switch-btn:hover {
  background: rgba(6, 182, 212, 0.1);
}
</style>
