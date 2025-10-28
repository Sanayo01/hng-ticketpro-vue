<template>
  <div class="dashboard-page">
    <h1>👋 Welcome Back! (Vue)</h1>
    <p>This is your high-level overview of the Ticket Management System.</p>

    <div class="stats-grid">
      <div class="stat-box">
        <h3>Total Tickets</h3>
        <p class="stat-number">125</p>
      </div>
      <div class="stat-box open">
        <h3>Open Tickets</h3>
        <p class="stat-number">45</p>
      </div>
      <div class="stat-box closed">
        <h3>Resolved Tickets</h3>
        <p class="stat-number">80</p>
      </div>
    </div>
    
    <div class="dashboard-actions">
      <router-link to="/tickets" class="action-button primary">
        Manage All Tickets →
      </router-link>
      <button @click="handleLogout" class="action-button secondary">
        Logout
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();

const handleLogout = () => {
  // Mandate: clear the session and return to the landing page.
  localStorage.removeItem("ticketapp_session");
  router.push('/');
};
</script>

<style scoped>
/* Paste the Dashboard CSS from your React implementation here */
.dashboard-page { padding: 40px 0; min-height: 70vh; }
.dashboard-page h1 { color: #007bff; margin-bottom: 5px; }
.dashboard-page p { font-size: 1.1rem; color: #555; margin-bottom: 30px; }

/* --- Stats Grid (Card-like Boxes) --- */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}
.stat-box {
  background: #fff;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); 
  border-left: 5px solid #007bff;
}
.stat-box h3 { font-size: 1.1rem; color: #666; margin-top: 0; }
.stat-box .stat-number { font-size: 2.5rem; font-weight: 700; color: #333; margin: 10px 0 0; }

/* Status Color Mandates for visual consistency */
.stat-box.open { border-left-color: #28a745; } /* Green tone */
.stat-box.closed { border-left-color: #6c757d; } /* Gray tone */

/* --- Action Buttons --- */
.dashboard-actions { display: flex; gap: 20px; margin-top: 30px; }

.action-button {
  padding: 12px 25px;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.3s;
}
.action-button.primary { background-color: #007bff; color: white; }
.action-button.secondary { background-color: transparent; border-color: #007bff; color: #007bff; }
.action-button.primary:hover { background-color: #0056b3; }
.action-button.secondary:hover { background-color: #e0f2ff; }
</style>