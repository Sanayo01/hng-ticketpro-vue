<template>
  <footer class="footer-container">
    <div class="footer-content">
      <p>&copy; 2025 TicketPro App (Vue). All rights reserved.</p>
      <div class="footer-links">
        <router-link to="#">Privacy</router-link>
        <router-link to="#">Terms</router-link>
      </div>
    </div>
  </footer>
</template>
<script setup></script>
<style scoped>
.footer-container { background-color: #333; color: #f0f0f0; padding: 20px 0; }
.footer-content { max-width: 1440px; margin: 0 auto; padding: 0 20px; display: flex; justify-content: space-between; align-items: center; }
.footer-links a { color: #f0f0f0; margin-left: 20px; }
</style>