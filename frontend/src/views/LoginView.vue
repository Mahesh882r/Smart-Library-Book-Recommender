<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-header">
        <div class="login-logo">📚</div>
        <h1 style="font-size:1.5rem;">SmartLibrary</h1>
        <p class="text-muted" style="font-size:13px; margin-top:4px;">Sign in to your account</p>
      </div>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label class="form-label">Username</label>
          <input v-model="form.username" type="text" class="form-input" placeholder="Enter username" required autofocus />
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <input v-model="form.password" type="password" class="form-input" placeholder="Enter password" required />
        </div>

        <div v-if="error" class="error-msg">{{ error }}</div>

        <button type="submit" class="btn btn-primary w-full" :disabled="loading" style="margin-top:0.5rem; justify-content:center;">
          {{ loading ? 'Signing in…' : 'Sign In' }}
        </button>
      </form>

      <p class="text-muted" style="font-size:11px; text-align:center; margin-top:1.5rem;">
        Smart Library Management System — Corporate Edition
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/index.js'

const authStore = useAuthStore()
const router = useRouter()

const form = ref({ username: '', password: '' })
const loading = ref(false)
const error = ref('')

async function handleLogin() {
  loading.value = true
  error.value = ''
  try {
    await authStore.login(form.value.username, form.value.password)
    router.push('/')
  } catch (e) {
    error.value = e.response?.data?.detail || 'Invalid credentials. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh; display: flex;
  align-items: center; justify-content: center;
  background: linear-gradient(135deg, #1E3A5F 0%, #2E86AB 100%);
}
.login-card {
  background: var(--surface); border-radius: 16px;
  padding: 2.5rem; width: min(420px, 92vw);
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
}
.login-header { text-align: center; margin-bottom: 2rem; }
.login-logo { font-size: 2.5rem; margin-bottom: 0.75rem; }
.error-msg {
  background: #FDECEC; color: #b03030;
  border: 1px solid #f5c6c6; border-radius: var(--radius);
  padding: 9px 12px; font-size: 13px; margin-bottom: 12px;
}
</style>
