<template>
  <section class="hero">
    <div class="hero-content">
      <h1 class="hero-title">🎟️ TicketPro (Vue)</h1>
      <p class="hero-text">
        Manage, track, and resolve tickets seamlessly — all in one place.
      </p>
      <div class="hero-buttons">
        <router-link to="/auth/signup" class="btn-primary">
          Get Started
        </router-link>
        <router-link to="/auth/login" class="btn-secondary">
          Login
        </router-link>
      </div>
    </div>

    <div class="circle"></div>

    <svg
      class="hero-wave"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
    >
      <path
        fill="#ffffff"
        fill-opacity="1"
        d="M0,160L80,170.7C160,181,320,203,480,192C640,181,800,139,960,144C1120,149,1280,203,1360,229.3L1440,256V0H0Z"
      ></path>
    </svg>
  </section>
</template>

<script setup>
</script>

<style scoped>
/* Paste your Hero CSS here to complete the design */
.hero {
  position: relative;
  min-height: calc(100vh - 80px); 
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  background: linear-gradient(to bottom right, #0077ff, #00c3ff);
  color: white;
  overflow: hidden;
}
.hero-content { z-index: 2; max-width: 600px; padding: 20px; }
.hero-title { font-size: 3rem; font-weight: 700; margin-bottom: 1rem; }
.hero-text { font-size: 1.2rem; margin-bottom: 2rem; }
.hero-buttons { display: flex; justify-content: center; gap: 1rem; }

.btn-primary, .btn-secondary {
  padding: 0.8rem 1.6rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  transition: 0.3s;
  text-decoration: none; 
  font-weight: bold;
}
.btn-primary { background-color: #fff; color: #0077ff; }
.btn-secondary { background-color: transparent; border: 2px solid white; color: white; }

.circle {
  position: absolute;
  top: 10%;
  left: -5%;
  width: 150px;
  height: 150px;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  z-index: 1;
}

.hero-wave {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100px; 
  z-index: 1;
}
</style>