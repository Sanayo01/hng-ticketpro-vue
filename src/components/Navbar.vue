<template>
  <nav class="navbar-main">
    <div class="navbar-content">
      <router-link to="/" class="logo">
        🎟️ <strong>TicketPro (Vue)</strong>
      </router-link>
      <div class="nav-links-public">
        <router-link to="/">Home</router-link>
        <router-link to="/contact">Contact</router-link>
        <router-link to="/auth/login" class="btn-login">Login</router-link>
      </div>
    </div>
  </nav>
</template>
<script setup></script>
<style scoped>
.navbar-main { background-color: #007bff; }
.navbar-content { max-width: 1440px; margin: 0 auto; padding: 15px 20px; display: flex; justify-content: space-between; align-items: center;}
.logo, .nav-links-public a { color: white; text-decoration: none; font-size: 1.5rem; }
.nav-links-public a { margin-left: 20px; font-size: 1rem; }
</style>