<template>
  <div>
    <div class="page-header">
      <div>
        <h1>Recommendations</h1>
        <p class="text-muted">Personalised picks based on your borrowing history</p>
      </div>
      <button class="btn btn-outline" @click="load">Refresh</button>
    </div>

    <div v-if="loading" class="spinner" />

    <div v-else-if="error" class="empty-state">
      <div class="icon">⚠️</div>
      <p>{{ error }}</p>
    </div>

    <div v-else-if="books.length === 0" class="empty-state">
      <div class="icon">📖</div>
      <p>Borrow a few books first — we'll personalise recommendations for you!</p>
      <RouterLink to="/books" class="btn btn-primary" style="margin-top:1rem;">Browse Books</RouterLink>
    </div>

    <div v-else>
      <p class="text-muted" style="margin-bottom:1rem; font-size:13px;">
        Showing top {{ books.length }} recommendations for you
      </p>
      <div class="rec-list">
        <RecommendationCard
          v-for="(book, idx) in books"
          :key="book.id"
          :book="book"
          :rank="idx + 1"
          @borrow="handleBorrow"
        />
      </div>
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useBorrowStore } from '@/store/index.js'
import api from '@/api/axios.js'
import RecommendationCard from '@/components/RecommendationCard.vue'

const borrowStore = useBorrowStore()
const books   = ref([])
const loading = ref(true)
const error   = ref('')
const toast   = ref('')

async function load() {
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.get('/recommendations/?limit=8')
    books.value = data.data || []
  } catch {
    error.value = 'Could not load recommendations. Please try again.'
  } finally {
    loading.value = false
  }
}

async function handleBorrow(book) {
  try {
    await borrowStore.borrowBook(book.id)
    const b = books.value.find(x => x.id === book.id)
    if (b) b.available_copies--
    showToast(`"${book.title}" borrowed!`)
  } catch (e) {
    showToast(e.response?.data?.message || 'Failed to borrow.')
  }
}

function showToast(msg) {
  toast.value = msg
  setTimeout(() => (toast.value = ''), 3000)
}

onMounted(load)
</script>

<style scoped>
.page-header { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1.5rem; }
.rec-list    { display:flex; flex-direction:column; gap:12px; max-width:720px; }
.toast {
  position:fixed; bottom:24px; left:50%; transform:translateX(-50%);
  background:var(--navy); color:#fff; padding:10px 22px;
  border-radius:999px; font-size:13px; z-index:999;
  box-shadow:var(--shadow-md);
}
</style>
