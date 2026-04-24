<template>
  <div>
    <div class="page-header">
      <div>
        <h1>Dashboard</h1>
        <p class="text-muted">Welcome back, {{ authStore.user?.username }}</p>
      </div>
      <RouterLink to="/books" class="btn btn-primary">Browse Books</RouterLink>
    </div>

    <!-- Stat Cards -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">Total Books</div>
        <div class="stat-value">{{ stats.totalBooks }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Active Borrows</div>
        <div class="stat-value" style="color:var(--warning);">{{ stats.activeBorrows }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Books Returned</div>
        <div class="stat-value" style="color:var(--success);">{{ stats.returned }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Recommendations</div>
        <div class="stat-value" style="color:var(--accent);">{{ stats.recommendations }}</div>
      </div>
    </div>

    <!-- Quick sections -->
    <div class="dashboard-grid">
      <!-- Recent borrows -->
      <div class="card">
        <div class="section-header">
          <h2>Recent Borrows</h2>
          <RouterLink to="/history" class="btn btn-outline btn-sm">View all</RouterLink>
        </div>
        <div v-if="borrowStore.loading" class="spinner" />
        <div v-else-if="recentBorrows.length === 0" class="empty-state">
          <div class="icon">📖</div>
          <p>No borrows yet.</p>
        </div>
        <table v-else class="data-table">
          <thead><tr><th>Book</th><th>Date</th><th>Status</th></tr></thead>
          <tbody>
            <tr v-for="r in recentBorrows" :key="r.id">
              <td style="font-weight:500;">{{ r.book_detail?.title }}</td>
              <td class="text-muted">{{ formatDate(r.borrowed_at) }}</td>
              <td>
                <span class="badge" :class="r.is_returned ? 'badge-success' : 'badge-warning'">
                  {{ r.is_returned ? 'Returned' : 'Active' }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Quick actions -->
      <div class="card">
        <h2 style="margin-bottom:1rem;">Quick Actions</h2>
        <div class="quick-actions">
          <RouterLink to="/books" class="quick-action-btn">
            <span>🔍</span> Browse all books
          </RouterLink>
          <RouterLink to="/recommendations" class="quick-action-btn">
            <span>⭐</span> My recommendations
          </RouterLink>
          <RouterLink to="/history" class="quick-action-btn">
            <span>📋</span> Borrow history
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore, useBooksStore, useBorrowStore } from '@/store/index.js'
import api from '@/api/axios.js'

const authStore  = useAuthStore()
const booksStore = useBooksStore()
const borrowStore = useBorrowStore()

const stats = ref({ totalBooks: 0, activeBorrows: 0, returned: 0, recommendations: 0 })
const recentBorrows = computed(() => borrowStore.records.slice(0, 5))

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

onMounted(async () => {
  await Promise.all([booksStore.fetchBooks(), borrowStore.fetchHistory()])
  const recs = await api.get('/recommendations/').catch(() => ({ data: { data: [] } }))

  stats.value = {
    totalBooks:    booksStore.total,
    activeBorrows: borrowStore.records.filter(r => !r.is_returned).length,
    returned:      borrowStore.records.filter(r => r.is_returned).length,
    recommendations: (recs.data.data || []).length,
  }
})
</script>

<style scoped>
.page-header { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1.5rem; }
.stats-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:14px; margin-bottom:1.5rem; }
.stat-card { background:var(--surface); border:1px solid var(--border); border-radius:var(--radius-lg); padding:1.25rem; }
.stat-label { font-size:11px; font-weight:600; text-transform:uppercase; letter-spacing:.06em; color:var(--text-muted); margin-bottom:6px; }
.stat-value { font-size:2rem; font-weight:800; color:var(--navy); }
.dashboard-grid { display:grid; grid-template-columns:2fr 1fr; gap:1rem; }
.section-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; }
.quick-actions { display:flex; flex-direction:column; gap:8px; }
.quick-action-btn {
  display:flex; align-items:center; gap:10px;
  padding:12px 14px; border-radius:var(--radius);
  border:1px solid var(--border); color:var(--text-primary);
  font-size:13.5px; font-weight:500; text-decoration:none;
  transition:background .15s;
}
.quick-action-btn:hover { background:var(--bg); text-decoration:none; }
@media(max-width:700px) { .dashboard-grid { grid-template-columns:1fr; } }
</style>
