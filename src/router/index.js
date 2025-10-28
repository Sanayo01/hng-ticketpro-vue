import { createRouter, createWebHistory } from 'vue-router'

// 1. Import all required components/pages 
// (You must create these files next, but this stops the immediate file import error)
import LandingPage from '../pages/LandingPage.vue'
import ContactPage from '../pages/ContactPage.vue'
import LoginPage from '../pages/Login.vue'
import SignupPage from '../pages/signup.vue'
import Dashboard from '../pages/Dashboard.vue'
import TicketManagement from '../pages/TicketManagement.vue'
import Layout from '../components/Layout.vue' 

// Function to check authentication (reusing the React logic)
const isAuthenticated = () => {
    return localStorage.getItem('ticketapp_session') !== null
}

const routes = [
  // Standalone routes (Auth pages)
  { path: '/auth/login', component: LoginPage },
  { path: '/auth/signup', component: SignupPage },

  // Routes using the main Layout (Nested)
  {
    path: '/',
    component: Layout,
    children: [
      { path: '', name: 'Home', component: LandingPage },
      { path: 'contact', name: 'Contact', component: ContactPage },
      
      // Protected Routes
      { 
        path: 'dashboard', 
        name: 'Dashboard', 
        component: Dashboard, 
        meta: { requiresAuth: true } 
      },
      { 
        path: 'tickets', 
        name: 'Tickets', 
        component: TicketManagement, 
        meta: { requiresAuth: true } 
      },
    ]
  },
  // Catch-all 404 route
  { path: '/:catchAll(.*)', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation Guard (Enforces Protected Routes)
router.beforeEach((to, from, next) => {
    if (to.meta.requiresAuth && !isAuthenticated()) {
        next('/auth/login')
    } else {
        next()
    }
})

export default router