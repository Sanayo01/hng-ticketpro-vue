<template>
  <div :class="['ticket-card', statusClass]">
    <div class="card-header">
      <h3 class="card-title">{{ ticket.title }}</h3>
      <span :class="['status-tag', statusClass]">{{ ticket.status.toUpperCase() }}</span>
    </div>
    <p class="card-description">{{ ticket.description.substring(0, 100) }}...</p>
    <div class="card-footer">
      <span class="priority">Priority: {{ ticket.priority || 'Low' }}</span>
      <span class="date">Created: {{ ticket.createdAt }}</span>
    </div>
    <div class="card-actions">
      <button class="btn-edit" @click="$emit('edit', ticket)">Edit</button>
      <button class="btn-delete" @click="$emit('delete', ticket.id)">Delete</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  ticket: {
    type: Object,
    required: true
  }
});

// Emits events for parent component to handle
defineEmits(['edit', 'delete']);

// Computed property for dynamic class based on status
const statusClass = computed(() => {
  return props.ticket.status.replace('_', '-');
});
</script>

<style scoped>
/* Paste the TicketCard CSS from the React implementation here */
.ticket-card { background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05); border-left: 5px solid #ccc; transition: transform 0.2s; }
.ticket-card:hover { transform: translateY(-2px); }
.card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.card-title { font-size: 1.15rem; margin: 0; color: #333; }
.card-description { color: #666; font-size: 0.95rem; margin-bottom: 15px; }
.card-footer { display: flex; justify-content: space-between; font-size: 0.85rem; color: #999; margin-bottom: 15px; padding-top: 10px; border-top: 1px dashed #eee; }

/* --- Status Tag Styling (Mandatory Colors) --- */
.status-tag { padding: 4px 10px; border-radius: 50px; font-size: 0.75rem; font-weight: 700; color: white; }
.status-tag.open { background-color: #28a745; } /* open → Green tone */
.status-tag.in-progress { background-color: #ffc107; color: #333; } /* in_progress → Amber tone */
.status-tag.closed { background-color: #6c757d; } /* closed → Gray tone */
/* Card Border Coloring */
.ticket-card.open { border-left-color: #28a745; }
.ticket-card.in-progress { border-left-color: #ffc107; }
.ticket-card.closed { border-left-color: #6c757d; }
.card-actions { display: flex; gap: 10px; }
.btn-edit, .btn-delete { padding: 8px 15px; border-radius: 6px; font-size: 0.9rem; cursor: pointer; border: 1px solid transparent; }
.btn-edit { background-color: #17a2b8; color: white; }
.btn-delete { background-color: #dc3545; color: white; }
</style>