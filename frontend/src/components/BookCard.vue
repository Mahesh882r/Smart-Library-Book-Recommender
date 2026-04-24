<template>
  <div class="book-card" @click="$emit('click', book)">
    <div class="book-card-header">
      <span class="badge badge-genre">{{ book.genre }}</span>
      <span class="badge" :class="book.is_available ? 'badge-success' : 'badge-danger'">
        {{ book.is_available ? 'Available' : 'Unavailable' }}
      </span>
    </div>
    <h3 class="book-title">{{ book.title }}</h3>
    <p class="book-author text-muted">by {{ book.author }}</p>
    <div class="book-footer">
      <span class="copies text-muted">{{ book.available_copies }} cop{{ book.available_copies === 1 ? 'y' : 'ies' }}</span>
      <slot name="action" />
    </div>
  </div>
</template>

<script setup>
defineProps({ book: { type: Object, required: true } })
defineEmits(['click'])
</script>

<style scoped>
.book-card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--radius-lg); padding: 1.1rem;
  cursor: pointer; transition: box-shadow 0.15s, transform 0.15s;
  display: flex; flex-direction: column; gap: 6px;
}
.book-card:hover { box-shadow: var(--shadow-md); transform: translateY(-2px); }
.book-card-header { display: flex; gap: 6px; flex-wrap: wrap; }
.book-title { font-size: 0.95rem; font-weight: 600; color: var(--navy); line-height: 1.3; margin-top: 4px; }
.book-author { font-size: 12px; }
.book-footer { display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 8px; }
.copies { font-size: 11px; }
</style>
