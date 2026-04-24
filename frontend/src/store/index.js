import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/api/axios.js'

// ── Auth Store ────────────────────────────────────────────────────────────
export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  const isAuthenticated = computed(() => !!localStorage.getItem('access_token'))

  async function login(username, password) {
    const { data } = await api.post('/auth/login/', { username, password })
    localStorage.setItem('access_token', data.access)
    localStorage.setItem('refresh_token', data.refresh)
    user.value = { username }
    localStorage.setItem('user', JSON.stringify({ username }))
  }

  function logout() {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
    user.value = null
  }

  return { user, isAuthenticated, login, logout }
})

// ── Books Store ───────────────────────────────────────────────────────────
export const useBooksStore = defineStore('books', () => {
  const books = ref([])
  const total = ref(0)
  const loading = ref(false)
  const error = ref(null)

  async function fetchBooks(params = {}) {
    loading.value = true
    error.value = null
    try {
      const { data } = await api.get('/books/', { params })
      // Handle paginated or flat response
      if (data.data?.results) {
        books.value = data.data.results
        total.value = data.data.count
      } else {
        books.value = data.data || []
        total.value = books.value.length
      }
    } catch (e) {
      error.value = e.response?.data?.detail || 'Failed to load books.'
    } finally {
      loading.value = false
    }
  }

  async function fetchBook(id) {
    const { data } = await api.get(`/books/${id}/`)
    return data.data
  }

  return { books, total, loading, error, fetchBooks, fetchBook }
})

// ── Borrow Store ──────────────────────────────────────────────────────────
export const useBorrowStore = defineStore('borrow', () => {
  const records = ref([])
  const loading = ref(false)

  async function fetchHistory() {
    loading.value = true
    try {
      const { data } = await api.get('/borrows/')
      records.value = data.data || []
    } finally {
      loading.value = false
    }
  }

  async function borrowBook(bookId) {
    const { data } = await api.post('/borrows/', { book: bookId })
    records.value.unshift(data.data)
    return data
  }

  async function returnBook(recordId) {
    const { data } = await api.post(`/borrows/${recordId}/return/`)
    const idx = records.value.findIndex((r) => r.id === recordId)
    if (idx !== -1) records.value[idx] = data.data
    return data
  }

  const activeCount = computed(() => records.value.filter((r) => !r.is_returned).length)

  return { records, loading, activeCount, fetchHistory, borrowBook, returnBook }
})
