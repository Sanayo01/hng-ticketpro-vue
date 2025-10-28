<template>
  <div class="ticket-management-page">
    <h1>Ticket Management (Vue)</h1>
    <button class="btn-primary" @click="openCreateModal">+ Create New Ticket</button>

    <div v-if="feedback.message" :class="['feedback-toast', feedback.type]">
        {{ feedback.message }}
    </div>

    <div class="ticket-list-grid">
      <div v-if="tickets.length > 0">
        <TicketCard
          v-for="ticket in tickets"
          :key="ticket.id"
          :ticket="ticket"
          @edit="openEditModal"
          @delete="handleDelete"
        />
      </div>
      <p v-else>No tickets found. Create one to get started!</p>
    </div>
    
    <TicketForm 
      v-if="isModalOpen"
      :ticket="editingTicket"
      @close="isModalOpen = false" 
      @submit="handleCreateOrUpdate"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getTickets, createTicket, updateTicket, deleteTicket } from "../data/mockTickets.js";
import TicketCard from '../components/TicketCard.vue/index.js';
import TicketForm from '../components/TicketForm.vue';

const tickets = ref([]);
const isModalOpen = ref(false);
const editingTicket = ref(null);
const feedback = ref({ type: '', message: '' });

// Load data on component mount
onMounted(() => {
  refreshTickets();
});

const refreshTickets = () => {
  tickets.value = getTickets();
};

const handleCreateOrUpdate = (formData) => {
  try {
    if (editingTicket.value) {
      updateTicket(editingTicket.value.id, formData);
      feedback.value = { type: 'success', message: 'Ticket updated successfully!' };
    } else {
      createTicket(formData);
      feedback.value = { type: 'success', message: 'New ticket created successfully!' };
    }
    refreshTickets();
    isModalOpen.value = false;
    editingTicket.value = null;
  } catch (error) {
    feedback.value = { type: 'error', message: 'Failed to save ticket. Please retry.' };
  }
};

const handleDelete = (id) => {
  if (window.confirm("Are you sure you want to delete this ticket?")) {
    const success = deleteTicket(id);
    if (success) {
      feedback.value = { type: 'success', message: 'Ticket deleted successfully.' };
      refreshTickets();
    } else {
      feedback.value = { type: 'error', message: 'Failed to delete ticket.' };
    }
  }
};

const openCreateModal = () => {
  editingTicket.value = null;
  isModalOpen.value = true;
};

const openEditModal = (ticket) => {
  editingTicket.value = ticket;
  isModalOpen.value = true;
};
</script>

<style scoped>
/* NOTE: Use the TicketManagement.css styles from the React implementation here */
.ticket-management-page { padding: 40px 0; min-height: 70vh; }
.ticket-management-page h1 { color: #007bff; margin-bottom: 20px; }
.btn-primary { 
  background-color: #007bff; color: white; padding: 10px 20px; border: none; 
  border-radius: 8px; cursor: pointer; font-size: 1rem; margin-bottom: 30px; 
}
.feedback-toast { padding: 15px; border-radius: 8px; margin-bottom: 20px; font-weight: 600; }
.feedback-toast.success { background-color: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
.feedback-toast.error { background-color: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
.ticket-list-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; }
</style>