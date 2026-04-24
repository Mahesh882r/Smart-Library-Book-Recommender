<template>
  <div class="rec-card">
    <div class="rec-rank">#{{ rank }}</div>
    <div class="rec-body">
      <span class="badge badge-genre">{{ book.genre }}</span>
      <h3 class="rec-title">{{ book.title }}</h3>
      <p class="rec-author text-muted">by {{ book.author }}</p>
      <div class="rec-footer">
        <span class="badge" :class="book.is_available ? 'badge-success' : 'badge-danger'">
          {{ book.is_available ? `${book.available_copies} available` : 'Unavailable' }}
        </span>
        <button
          v-if="book.is_available"
          class="btn btn-accent btn-sm"
          @click.stop="$emit('borrow', book)"
        >Borrow</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  book: { type: Object, required: true },
  rank: { type: Number, required: true },
})
defineEmits(['borrow'])
</script>

<style scoped>
.rec-card {
  display: flex; gap: 1rem; align-items: flex-start;
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius-lg); padding: 1.1rem;
  box-shadow: var(--shadow);
}
.rec-rank {
  font-size: 1.4rem; font-weight: 800; color: var(--border);
  min-width: 36px; line-height: 1;
}
.rec-body { flex: 1; display: flex; flex-direction: column; gap: 5px; }
.rec-title { font-size: 0.95rem; font-weight: 600; color: var(--navy); }
.rec-author { font-size: 12px; }
.rec-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 6px; }
</style>
