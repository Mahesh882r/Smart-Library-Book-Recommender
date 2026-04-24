<template>
  <div class="card" style="padding:0; overflow:hidden;">
    <table class="data-table">
      <thead>
        <tr>
          <th>Book</th>
          <th>Genre</th>
          <th>Borrowed</th>
          <th>Returned</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="records.length === 0">
          <td colspan="6" style="text-align:center; padding:2rem; color:var(--text-muted);">No borrow records found.</td>
        </tr>
        <tr v-for="r in records" :key="r.id">
          <td>
            <div style="font-weight:600; color:var(--navy);">{{ r.book_detail?.title }}</div>
            <div class="text-muted" style="font-size:11px;">{{ r.book_detail?.author }}</div>
          </td>
          <td><span class="badge badge-genre">{{ r.book_detail?.genre }}</span></td>
          <td>{{ formatDate(r.borrowed_at) }}</td>
          <td>{{ r.returned_at ? formatDate(r.returned_at) : '—' }}</td>
          <td>
            <span class="badge" :class="r.is_returned ? 'badge-success' : 'badge-warning'">
              {{ r.is_returned ? 'Returned' : 'Active' }}
            </span>
          </td>
          <td>
            <button
              v-if="!r.is_returned"
              class="btn btn-outline btn-sm"
              :disabled="returning === r.id"
              @click="$emit('return', r.id)"
            >
              {{ returning === r.id ? '...' : 'Return' }}
            </button>
            <span v-else class="text-muted" style="font-size:12px;">Done</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  records: { type: Array, required: true },
  returning: { type: [String, Number], default: null },
})
defineEmits(['return'])

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  })
}
</script>
