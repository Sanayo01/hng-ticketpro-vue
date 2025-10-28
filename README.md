# 🚀 TicketPro Web App (Vue.js Implementation)

This is the Vue.js version of the Multi-Framework Ticket Web Application for Frontend Stage 2. This implementation uses Vue 3 Composition API for reactive logic and state management, strictly maintaining the same UI/UX and functional requirements as the React version.

## :clipboard: Core Features Delivered

- **Landing Page:** Includes the required Hero section (wavy SVG background, decorative circles) and is fully responsive.
- **Authentication:** Simulated Login/Signup using Vue Router Navigation Guards (`router.beforeEach`) and `localStorage` (`ticketapp_session`) for session management.
- **Protected Routes:** Dashboard and Ticket Management pages are only accessible after successful login.
- **Dashboard:** Displays mock summary statistics and provides navigation to the Ticket Management screen.
- **Ticket Management (CRUD):** Full functionality to Create, Read, Update, and Delete tickets with real-time, inline form validation using local state and mock data.
- **Design:** Enforces **max-width: 1440px** and uses consistent design language (box shadows, status color rules).

## :package: Frameworks and Libraries Used

| Category            | Technology               | Purpose                                                                                                               |
| :------------------ | :----------------------- | :-------------------------------------------------------------------------------------------------------------------- |
| **Framework**       | **Vue.js** (v3)          | Reactive component-based UI development using the Composition API (`<script setup>`).                                 |
| **Build Tool**      | **Vite**                 | Fast development server and bundling.                                                                                 |
| **Routing**         | **Vue Router**           | Client-side routing, nested routes, and implementation of navigation guards for protection.                           |
| **State/Data**      | **Vue Ref/Reactive**     | Local component state management.                                                                                     |
| **Data Simulation** | **Local In-Memory Mock** | Simulated CRUD operations using standard JavaScript and `localStorage` for basic data persistence (`mockTickets.js`). |

## :gear: Setup and Execution Steps

Follow these steps to get the Vue application running locally.

### 1. Prerequisites

- Node.js (LTS version recommended)
- npm (or yarn/pnpm)

### 2. Installation

Navigate to this Vue project directory (`/vue-app`) in your terminal and install dependencies:

```bash
npm install
```
