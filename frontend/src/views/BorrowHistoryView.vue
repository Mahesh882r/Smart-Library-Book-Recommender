<template>
  <div>
    <div class="page-header">
      <div>
        <h1>My Borrow History</h1>
        <p class="text-muted">{{ activeCount }} active · {{ returned }} returned</p>
      </div>
    </div>

    <div v-if="borrowStore.loading" class="spinner" />

    <div v-else>
      <!-- Filter tabs -->
      <div class="tabs" style="margin-bottom:1rem;">
        <button
          v-for="tab in tabs" :key="tab.value"
          class="tab-btn"
          :class="{ active: activeTab === tab.value }"
          @click="activeTab = tab.value"
        >{{ tab.label }}</button>
      </div>

      <BorrowTable :records="filteredRecords" :returning="returningId" @return="handleReturn" />
    </div>

    <div v-if="toast" class="toast">{{ toast }}</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useBorrowStore } from '@/store/index.js'
import BorrowTable from '@/components/BorrowTable.vue'

const borrowStore = useBorrowStore()

const activeTab  = ref('all')
const returningId = ref(null)
const toast      = ref('')

const tabs = [
  { label: 'All',      value: 'all' },
  { label: 'Active',   value: 'active' },
  { label: 'Returned', value: 'returned' },
]

const filteredRecords = computed(() => {
  if (activeTab.value === 'active')   return borrowStore.records.filter(r => !r.is_returned)
  if (activeTab.value === 'returned') return borrowStore.records.filter(r =>  r.is_returned)
  return borrowStore.records
})

const activeCount = computed(() => borrowStore.records.filter(r => !r.is_returned).length)
const returned    = computed(() => borrowStore.records.filter(r =>  r.is_returned).length)

async function handleReturn(recordId) {
  returningId.value = recordId
  try {
    await borrowStore.returnBook(recordId)
    showToast('Book returned successfully!')
  } catch {
    showToast('Failed to return book. Please try again.')
  } finally {
    returningId.value = null
  }
}

function showToast(msg) {
  toast.value = msg
  setTimeout(() => (toast.value = ''), 3000)
}

onMounted(() => borrowStore.fetchHistory())
</script>

<style scoped>
.page-header { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:1.25rem; }
.tabs { display:flex; gap:6px; }
.tab-btn {
  padding:7px 18px; border-radius:var(--radius); border:1px solid var(--border);
  background:var(--surface); color:var(--text-muted); font-size:13px; cursor:pointer;
  transition:background .15s, color .15s;
}
.tab-btn.active { background:var(--navy); color:#fff; border-color:var(--navy); }
.toast {
  position:fixed; bottom:24px; left:50%; transform:translateX(-50%);
  background:var(--navy); color:#fff; padding:10px 22px;
  border-radius:999px; font-size:13px; z-index:999;
  box-shadow:var(--shadow-md);
}
</style>
