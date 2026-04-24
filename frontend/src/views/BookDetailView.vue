<template>
  <div>
    <button class="btn btn-outline btn-sm" style="margin-bottom:1rem;" @click="$router.back()">← Back</button>

    <div v-if="loading" class="spinner" />

    <div v-else-if="book" class="detail-layout">
      <!-- Left: book info -->
      <div class="card" style="flex:2;">
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:1rem;">
          <span class="badge badge-genre">{{ book.genre }}</span>
          <span class="badge" :class="book.is_available ? 'badge-success' : 'badge-danger'">
            {{ book.is_available ? 'Available' : 'Unavailable' }}
          </span>
        </div>
        <h1 style="font-size:1.6rem;">{{ book.title }}</h1>
        <p class="text-muted" style="margin-top:4px;">by <strong>{{ book.author }}</strong></p>
        <p style="margin-top:1.25rem; line-height:1.7; color:var(--text-muted);">{{ book.description || 'No description available.' }}</p>

        <div class="meta-row" style="margin-top:1.5rem;">
          <div class="meta-item"><span class="meta-label">ISBN</span><span>{{ book.isbn }}</span></div>
          <div class="meta-item"><span class="meta-label">Copies</span><span>{{ book.available_copies }}</span></div>
          <div class="meta-item"><span class="meta-label">Added</span><span>{{ formatDate(book.created_at) }}</span></div>
        </div>
      </div>

      <!-- Right: actions -->
      <div style="flex:1; display:flex; flex-direction:column; gap:14px;">
        <div class="card">
          <h3 style="margin-bottom:12px;">Borrow this book</h3>
          <p class="text-muted" style="font-size:13px; margin-bottom:1rem;">
            {{ book.is_available ? `${book.available_copies} cop${book.available_copies === 1 ? 'y' : 'ies'} currently available.` : 'No copies available right now.' }}
          </p>
          <div v-if="error" class="error-msg mb-4">{{ error }}</div>
          <button
            class="btn btn-accent w-full"
            style="justify-content:center;"
            :disabled="!book.is_available || borrowing"
            @click="handleBorrow"
          >
            {{ borrowing ? 'Processing…' : 'Borrow Now' }}
          </button>
        </div>

        <div v-if="toast" class="toast-inline">{{ toast }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBooksStore, useBorrowStore } from '@/store/index.js'

const route      = useRoute()
const booksStore = useBooksStore()
const borrowStore = useBorrowStore()

const book     = ref(null)
const loading  = ref(true)
const borrowing = ref(false)
const error    = ref('')
const toast    = ref('')

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' })
}

async function handleBorrow() {
  borrowing.value = true
  error.value = ''
  try {
    await borrowStore.borrowBook(book.value.id)
    book.value.available_copies--
    toast.value = 'Borrowed successfully!'
    setTimeout(() => (toast.value = ''), 3000)
  } catch (e) {
    error.value = e.response?.data?.message || 'Could not borrow this book.'
  } finally {
    borrowing.value = false
  }
}

onMounted(async () => {
  try { book.value = await booksStore.fetchBook(route.params.id) }
  finally { loading.value = false }
})
</script>

<style scoped>
.detail-layout { display:flex; gap:1.25rem; align-items:flex-start; }
.meta-row { display:flex; gap:1.5rem; flex-wrap:wrap; border-top:1px solid var(--border); padding-top:1rem; }
.meta-item { display:flex; flex-direction:column; gap:2px; }
.meta-label { font-size:10px; font-weight:700; text-transform:uppercase; letter-spacing:.07em; color:var(--text-muted); }
.error-msg { background:#FDECEC; color:#b03030; border:1px solid #f5c6c6; border-radius:var(--radius); padding:9px 12px; font-size:13px; }
.toast-inline { background:#E8F8F0; color:#1a7a45; border:1px solid #b7e8cc; border-radius:var(--radius); padding:10px 14px; font-size:13px; font-weight:500; text-align:center; }
@media(max-width:640px) { .detail-layout { flex-direction:column; } }
</style>
