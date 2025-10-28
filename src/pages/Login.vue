<template>
  <div class="auth-container">
    <div class="auth-box">
      <h1>Login to TicketPro (Vue)</h1>
      <p>Use test@user.com and 'password' to login.</p>
      
      <form @submit.prevent="handleLogin" class="auth-form">
        <label for="email">Email</label>
        <input type="email" id="email" v-model="email" required />

        <label for="password">Password</label>
        <input type="password" id="password" v-model="password" required />

        <p v-if="error" class="error-message">{{ error }}</p>
        
        <button type="submit" class="auth-button">Log In</button>
      </form>

      <p class="auth-footer-link">
        Don't have an account? 
        <router-link to="/auth/signup">Sign Up</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router'; 

const email = ref('');
const password = ref('');
const error = ref('');
const router = useRouter();

const handleLogin = () => {
  error.value = '';

  if (email.value === "test@user.com" && password.value === "password") {
    localStorage.setItem("ticketapp_session", "mock_vue_token_12345");
    router.push('/dashboard'); // <-- Redirect to dashboard
  } else {
    error.value = "Login failed. Invalid email or password.";
  }
};
</script>

<style scoped>
/* NOTE: Include the styles provided in Step 8.7 here as well */
.auth-container { display: flex; justify-content: center; align-items: center; min-height: 100vh; background-color: #f5f5f5; }
.auth-box { width: 100%; max-width: 400px; padding: 40px; background: white; border-radius: 12px; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1); text-align: center; }
.auth-box h1 { color: #007bff; margin-bottom: 25px; font-size: 1.8rem; }
.auth-form { text-align: left; }
.auth-form label { display: block; margin-top: 15px; margin-bottom: 5px; font-weight: 600; }
.auth-form input { width: 100%; padding: 12px; margin-bottom: 10px; border: 1px solid #ddd; border-radius: 8px; box-sizing: border-box; }
.auth-button { width: 100%; padding: 12px; margin-top: 25px; background-color: #007bff; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 1rem; font-weight: 700; transition: background-color 0.3s; }
.error-message { color: red; margin-top: 10px; font-size: 0.9rem; background-color: #ffe0e0; padding: 8px; border-radius: 4px; }
.auth-footer-link { margin-top: 20px; font-size: 0.95rem; }
</style>