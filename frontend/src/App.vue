<template>
  <div id="app-shell">
    <Navbar v-if="authStore.isAuthenticated" />
    <main :class="authStore.isAuthenticated ? 'main-content' : ''">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/store/index.js'
import Navbar from '@/components/Navbar.vue'

const authStore = useAuthStore()
</script>

<style>
#app-shell { min-height: 100vh; display: flex; flex-direction: column; }
.main-content { flex: 1; padding: 2rem; max-width: 1200px; margin: 0 auto; width: 100%; }
</style>
