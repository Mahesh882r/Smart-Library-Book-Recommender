<template>
  <div>
    <div class="page-header">
      <h1>Books</h1>
      <span class="text-muted" style="font-size:13px;">{{ booksStore.total }} books in library</span>
    </div>

    <!-- Filters -->
    <div class="filters card" style="margin-bottom:1.25rem;">
      <div class="filters-row">
        <input v-model="search" type="text" class="form-input" placeholder="Search by title, author or ISBN…" style="flex:1;" />
        <select v-model="genre" class="form-select" style="width:180px;">
          <option value="">All Genres</option>
          <option v-for="g in genres" :key="g" :value="g">{{ g }}</option>
        </select>
        <button class="btn btn-outline" @click="resetFilters">Reset</button>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="booksStore.loading" class="spinner" />

    <!-- Empty -->
    <div v-else-if="booksStore.books.length === 0" class="empty-state">
      <div class="icon">📚</div>
      <p>No books found matching your search.</p>
    </div>

    <!-- Grid -->
    <div v-else class="books-grid">
      <BookCard
        v-for="book in booksStore.books"
        :key="book.id"
        :book="book"
        @click="openDetail(book)"
      >
        <template #action>
          <button
            v-if="book.is_available"
            class="btn btn-accent btn-sm"
            @click.stop="openBorrowModal(book)"
          >Borrow</button>
        </template>
      </BookCard>
    </div>

    <!-- Borrow confirmation modal -->
    <div v-if="borrowTarget" class="modal-overlay" @click.self="borrowTarget = null">
      <div class="modal">
        <h3 class="modal-title">Confirm Borrow</h3>
        <p style="font-size:14px; color:var(--text-muted); margin-top:6px;">
          You are about to borrow <strong style="color:var(--navy);">{{ borrowTarget.title }}</strong> by {{ borrowTarget.author }}.
        </p>
        <div v-if="borrowError" class="error-msg mt-2">{{ borrowError }}</div>
        <div class="modal-actions">
          <button class="btn btn-outline" @click="borrowTarget = null">Cancel</button>
          <button class="btn btn-accent" :disabled="borrowing" @click="confirmBorrow">
            {{ borrowing ? 'Processing…' : 'Confirm Borrow' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Success toast -->
    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useBooksStore, useBorrowStore } from '@/store/index.js'
import BookCard from '@/components/BookCard.vue'
import { useRouter } from 'vue-router'

const booksStore = useBooksStore()
const borrowStore = useBorrowStore()
const router = useRouter()

const search  = ref('')
const genre   = ref('')
const genres  = ['Fiction', 'Non-Fiction', 'Science', 'History', 'Technology', 'Other']
const borrowTarget = ref(null)
const borrowing    = ref(false)
const borrowError  = ref('')
const toast        = ref('')

let searchTimer = null

watch(search, (val) => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => booksStore.fetchBooks({ search: val, genre: genre.value }), 350)
})
watch(genre, (val) => booksStore.fetchBooks({ search: search.value, genre: val }))

function resetFilters() { search.value = ''; genre.value = '' }
function openDetail(book) { router.push(`/books/${book.id}`) }
function openBorrowModal(book) { borrowTarget.value = book; borrowError.value = '' }

async function confirmBorrow() {
  borrowing.value = true
  borrowError.value = ''
  try {
    await borrowStore.borrowBook(borrowTarget.value.id)
    // Update available_copies in local list
    const b = booksStore.books.find(x => x.id === borrowTarget.value.id)
    if (b) b.available_copies--
    borrowTarget.value = null
    showToast('Book borrowed successfully!')
  } catch (e) {
    borrowError.value = e.response?.data?.message || 'Failed to borrow book.'
  } finally {
    borrowing.value = false
  }
}

function showToast(msg) {
  toast.value = msg
  setTimeout(() => (toast.value = ''), 3000)
}

onMounted(() => booksStore.fetchBooks())
</script>

<style scoped>
.page-header { display:flex; align-items:baseline; gap:1rem; margin-bottom:1rem; }
.filters-row { display:flex; gap:10px; flex-wrap:wrap; }
.books-grid  { display:grid; grid-template-columns:repeat(auto-fill, minmax(240px,1fr)); gap:14px; }
.error-msg   { background:#FDECEC; color:#b03030; border:1px solid #f5c6c6; border-radius:var(--radius); padding:9px 12px; font-size:13px; }
.toast {
  position:fixed; bottom:24px; left:50%; transform:translateX(-50%);
  background:var(--navy); color:#fff; padding:10px 22px;
  border-radius:999px; font-size:13px; z-index:999;
  box-shadow:var(--shadow-md);
}
</style>
