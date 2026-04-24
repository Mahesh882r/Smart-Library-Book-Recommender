<template>
  <nav class="navbar">
    <div class="navbar-inner">
      <RouterLink to="/" class="navbar-brand">
        <span class="brand-icon">📚</span>
        <span class="brand-name">SmartLibrary</span>
      </RouterLink>

      <div class="navbar-links">
        <RouterLink to="/"               class="nav-link">Dashboard</RouterLink>
        <RouterLink to="/books"          class="nav-link">Books</RouterLink>
        <RouterLink to="/history"        class="nav-link">My Borrows</RouterLink>
        <RouterLink to="/recommendations"class="nav-link">Recommendations</RouterLink>
      </div>

      <div class="navbar-right">
        <span class="nav-user">{{ authStore.user?.username }}</span>
        <button class="btn btn-outline btn-sm" @click="handleLogout">Logout</button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from '@/store/index.js'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

function handleLogout() {
  authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.navbar {
  background: var(--navy);
  color: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  position: sticky; top: 0; z-index: 100;
}
.navbar-inner {
  display: flex; align-items: center; gap: 2rem;
  max-width: 1200px; margin: 0 auto;
  padding: 0 2rem; height: 60px;
}
.navbar-brand {
  display: flex; align-items: center; gap: 8px;
  color: #fff; font-weight: 700; font-size: 1.1rem; text-decoration: none;
}
.brand-icon { font-size: 1.3rem; }
.navbar-links { display: flex; gap: 0.25rem; flex: 1; }
.nav-link {
  color: rgba(255,255,255,0.75); padding: 6px 14px;
  border-radius: 6px; font-size: 13.5px; font-weight: 500;
  text-decoration: none; transition: background 0.15s, color 0.15s;
}
.nav-link:hover, .nav-link.router-link-active {
  background: rgba(255,255,255,0.12); color: #fff;
}
.navbar-right { display: flex; align-items: center; gap: 12px; margin-left: auto; }
.nav-user { font-size: 13px; color: rgba(255,255,255,0.7); }
.btn-outline { border-color: rgba(255,255,255,0.4); color: #fff; }
.btn-outline:hover { background: rgba(255,255,255,0.12); }
</style>
