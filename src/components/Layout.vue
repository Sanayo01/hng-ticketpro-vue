<template>
  <div class="app-wrapper">
    <Navbar />

    <main class="content-container">
      <div class="page-content">
        <router-view />
      </div>
    </main>

    <Footer />
  </div>
</template>

<script setup>
import Navbar from './Navbar.vue'
import Footer from './Footer.vue'
</script>

<style scoped>
.app-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.content-container {
  flex-grow: 1; 
  padding: 0 20px;
}
.page-content {
  max-width: 1440px;
  margin: 0 auto;
  width: 100%;
}
</style>