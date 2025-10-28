<template>
  <div class="auth-container">
    <div class="auth-box">
      <h1>Create Your Account (Vue)</h1>
      <form @submit.prevent="handleSignup" class="auth-form">
        <label for="name">Name</label>
        <input type="text" id="name" v-model="formData.name" required />

        <label for="email">Email</label>
        <input type="email" id="email" v-model="formData.email" required />

        <label for="password">Password (min 6 chars)</label>
        <input
          type="password"
          id="password"
          v-model="formData.password"
          required
        />

        <p v-if="error" class="error-message">{{ error }}</p>
        <p v-if="message" class="success-message">{{ message }}</p>

        <button type="submit" class="auth-button">Sign Up</button>
      </form>

      <p class="auth-footer-link">
        Already have an account?
        <router-link to="/auth/login">Login</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const formData = ref({
  name: "",
  email: "",
  password: "",
});
const message = ref("");
const error = ref("");

const handleSignup = () => {
  message.value = "";
  error.value = "";

  // Basic validation
  if (
    !formData.value.name ||
    !formData.value.email ||
    !formData.value.password
  ) {
    error.value = "All fields are required.";
    return;
  }
  if (formData.value.password.length < 6) {
    error.value = "Password must be at least 6 characters long.";
    return;
  }

  // Signup Simulation
  message.value = `Account created successfully for ${formData.value.name}! Please log in.`;
  formData.value = { name: "", email: "", password: "" }; // Clear form
};
</script>

<style scoped>
/* Reusing the CSS from Login.vue */
.success-message {
  color: green;
  margin-top: 10px;
  font-size: 0.9rem;
  background-color: #e0ffe0;
  padding: 8px;
  border-radius: 4px;
}
</style>
