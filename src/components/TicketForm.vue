<template>
  <div class="modal-overlay">
    <div class="modal-content">
      <h2>{{ ticket ? 'Edit Ticket' : 'Create New Ticket' }}</h2>
      <form @submit.prevent="handleSubmit" class="ticket-form">
          
        <label for="title">Title*</label>
        <input
          type="text"
          id="title"
          v-model="formData.title"
          placeholder="A brief title for the issue"
        />
        <p v-if="errors.title" class="inline-error">{{ errors.title }}</p>
        
        <label for="description">Description</label>
        <textarea
          id="description"
          v-model="formData.description"
          rows="4"
        />

        <label for="status">Status*</label>
        <select id="status" v-model="formData.status">
          <option v-for="s in statusOptions" :key="s" :value="s">{{ s.toUpperCase() }}</option>
        </select>
        <p v-if="errors.status" class="inline-error">{{ errors.status }}</p>

        <label for="priority">Priority</label>
        <select id="priority" v-model="formData.priority">
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <div class="form-actions">
          <button type="submit" class="btn-primary">
            {{ ticket ? 'Save Changes' : 'Create Ticket' }}
          </button>
          <button type="button" class="btn-secondary" @click="$emit('close')">
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, watch } from 'vue';

const props = defineProps({
  ticket: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['submit', 'close']);

const statusOptions = ["open", "in_progress", "closed"];

// Using reactive for the form data
const formData = reactive({
  title: props.ticket?.title || "",
  description: props.ticket?.description || "",
  status: props.ticket?.status || "open",
  priority: props.ticket?.priority || "Low",
});

const errors = ref({});

const validate = () => {
  const newErrors = {};
  if (!formData.title?.trim()) {
    newErrors.title = "Title field is mandatory.";
  }
  if (!formData.status) {
    newErrors.status = "Status field is mandatory.";
  } else if (!statusOptions.includes(formData.status)) {
    newErrors.status = `Status must be one of: ${statusOptions.join(", ")}.`;
  }
  errors.value = newErrors;
  return Object.keys(newErrors).length === 0;
};

const handleSubmit = () => {
  if (validate()) {
    emit('submit', { ...formData });
  }
};
</script>

<style scoped>
/* Paste the Modal/Form CSS from the React implementation here */
.modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background-color: rgba(0, 0, 0, 0.5); display: flex; justify-content: center; align-items: center; z-index: 1000; }
.modal-content { background: white; padding: 30px; border-radius: 10px; width: 90%; max-width: 500px; box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2); }
.modal-content h2 { color: #007bff; margin-top: 0; margin-bottom: 25px; border-bottom: 1px solid #eee; padding-bottom: 15px; }
.ticket-form label { display: block; margin-top: 15px; margin-bottom: 5px; font-weight: 600; }
.ticket-form input[type="text"], .ticket-form textarea, .ticket-form select { width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 6px; box-sizing: border-box; }
.inline-error { color: #dc3545; font-size: 0.9rem; margin-top: 5px; }
.form-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 30px; }
.btn-secondary { background-color: #6c757d; color: white; padding: 10px 20px; border: none; border-radius: 8px; cursor: pointer; font-size: 1rem; }
.btn-primary { background-color: #007bff; color: white; padding: 10px 20px; border: none; border-radius: 8px; cursor: pointer; font-size: 1rem; }
</style>