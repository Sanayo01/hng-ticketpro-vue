<template>
  <div class="contact-page">
    <h1>Contact Us (Vue)</h1>
    <p>We’d love to hear from you! Fill out the form below.</p>

    <form @submit.prevent="handleSubmit" class="contact-form">
      <label for="name">Name</label>
      <input
        type="text"
        id="name"
        v-model="formData.name"
        required
      />

      <label for="email">Email</label>
      <input
        type="email"
        id="email"
        v-model="formData.email"
        required
      />

      <label for="message">Message</label>
      <textarea
        id="message"
        v-model="formData.message"
        rows="5"
        required
      ></textarea>

      <button type="submit">Send Message</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const formData = ref({
  name: "",
  email: "",
  message: "",
});

const handleSubmit = () => {
  alert(`Thanks ${formData.value.name}, your message has been received!`);
  // Reset form
  formData.value = { name: "", email: "", message: "" };
};
</script>

<style scoped>
/* Paste the Contact CSS from your React implementation here */
.contact-page {
  max-width: 600px;
  margin: 50px auto;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  background-color: #fff;
}

.contact-page h1 { text-align: center; color: #007bff; margin-bottom: 10px; }
.contact-page p { text-align: center; color: #666; margin-bottom: 25px; }

.contact-form label { display: block; margin-top: 15px; margin-bottom: 5px; font-weight: bold; }

.contact-form input[type="text"],
.contact-form input[type="email"],
.contact-form textarea {
  width: 100%;
  padding: 10px;
  margin-bottom: 15px;
  border: 1px solid #ccc;
  border-radius: 6px;
  box-sizing: border-box;
}

.contact-form button {
  display: block;
  width: 100%;
  padding: 12px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}
.contact-form button:hover { background-color: #0056b3; }
</style>