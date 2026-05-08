# TaskPilot AI - Full Stack Assessment

This repository contains the Full-Stack application developed for the Round 1 Assessment. It represents a robust, highly-polished, and secure Project and Task Management platform named **TaskPilot AI**.

## 🚀 Live Demo & Deployment

*   **Frontend Deployment (Vercel):** *Deploy on Vercel*
*   **Backend Deployment (Render):** *Deploy on Render*
*   **Database:** MongoDB Atlas

## 🏗️ Technology Stack

**Frontend:**
*   React 18 + Vite (TypeScript)
*   Tailwind CSS (v4) for styling and theming
*   Zustand for lightweight global state management
*   React Router DOM for routing
*   React Hook Form + Zod for robust form validation
*   Framer Motion for fluid micro-animations
*   Recharts for dynamic analytics
*   React Hot Toast for elegant notifications
*   Lucide React for iconography

**Backend:**
*   Node.js + Express
*   MongoDB + Mongoose
*   JSON Web Token (JWT) + bcryptjs for Authentication
*   express-validator, helmet, cors, morgan, and cookie-parser

## 🌟 Key Features

1.  **Authentication & Security:** Secure JWT-based registration and login, password hashing, environment variables, and protected REST routes.
2.  **Role-Based Access Control (RBAC):** Distinct permissions for Admin, Manager, and Employee roles.
3.  **Project & Task Management:** Comprehensive CRUD operations.
4.  **Dashboard & Analytics:** Real-time data presentation utilizing Recharts.
5.  **Modern UI/UX & Visual Polish:**
    *   Responsive Layout & Mobile Sidebar
    *   Persistent Dark/Light Mode toggle
    *   Skeleton loaders & Empty states
    *   Search, filter, and pagination implementation
    *   Task status badges & priority color coding

## 🛠️ Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <your-repo-link>
    cd edlade.ai
    ```

2.  **Environment Variables:**
    *   Navigate to the `server/` directory.
    *   Update the `.env` file with your credentials:
        ```env
        PORT=5000
        MONGO_URI=your_mongodb_uri
        JWT_SECRET=your_jwt_secret
        ```

3.  **Run the Backend:**
    ```bash
    cd server
    npm install
    npm run dev
    ```

4.  **Run the Frontend:**
    ```bash
    cd client
    npm install
    npm run dev
    ```

## ✅ Important Interview Points

*   **Why JWT?** Stateless authentication enables easier vertical/horizontal scaling without server-side session overhead.
*   **Why MongoDB?** Flexible schema design aligns well with rapid development cycles and hierarchical data models.
*   **Why React?** Reusable component architecture promotes maintainability and clean UI state management.
*   **Why RBAC?** Ensures secure, multi-tenant operations where employees only see appropriate information.
*   **Why Zustand?** Offers a lightweight, boilerplate-free state management solution over Redux.

---

### Author
Designed & Developed for Ethara.AI Round 1 Assessment.
