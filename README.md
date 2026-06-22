# Plannr 📋 
> Plan better. Do more.

Plannr is a modern, responsive, and fully functional Task Management application built to help individuals organize their daily tasks efficiently. Developed as a showcase for full-stack web development, Plannr utilizes the robust **MERN Stack** (MongoDB, Express, React, Node.js) combined with **Vite** and **Tailwind CSS**.

---

## 🚀 Features

### Authentication & Security
- User registration and login using **JWT (JSON Web Tokens)**.
- Secure password hashing using **bcryptjs**.
- Protected routes to ensure data privacy.
- User Profile management (Update Name, Email, Password, and Delete Account).
- Role-based badges (e.g., Admin support).

### Task Management (CRUD)
- Create tasks with detailed attributes: Title, Description, Status, Priority, Category, and Deadline.
- Edit and delete tasks securely.
- "Quick Update" functionality to change task status (Todo → In Progress → Done) directly from the dashboard.

### Dashboard & Analytics
- Visual metric cards summarizing total tasks, completed tasks, overdue tasks, and tasks due today.
- Real-time search with **debounced** inputs.
- Robust filtering options (by Status, Priority, and Category) combined with sorting options.
- Dedicated **Upcoming** page to track tasks nearing their deadlines.

### Superior UI / UX
- Clean, colorful, and modern design system built with **Tailwind CSS**.
- Responsive layout that adapts seamlessly to desktop, tablet, and mobile screens.
- Empty states, loading skeletons, and interactive toast notifications.
- Smooth CSS animations (scale-in and fade-in) for modals and dropdowns.

---

## 🛠️ Tech Stack

**Frontend:**
- [React](https://reactjs.org/) (v18)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Router DOM](https://reactrouter.com/)
- [TanStack Query](https://tanstack.com/query/latest) (React Query for state management/caching)
- [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) (Validation)
- [Lucide React](https://lucide.dev/) (Icons)

**Backend:**
- [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/) & [Mongoose](https://mongoosejs.com/)
- [JWT](https://jwt.io/) (Auth)
- Express Validator

---

## 💻 Running Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v20+) and a MongoDB instance (or Atlas cluster URI) ready.

### 1. Clone the repository
```bash
git clone https://github.com/your-username/plannr.git
cd plannr
```

### 2. Install dependencies
Install both backend and frontend dependencies using the root script:
```bash
npm run install:all
```

### 3. Environment Variables
You need to set up the `.env` files for both the server and client.

**Server (`server/.env`)**
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Client (`client/.env`)**
```env
VITE_API_URL=http://localhost:5000
```

### 4. Start the Application
Run the backend and frontend dev servers concurrently:
```bash
# Terminal 1 - Start the backend server (runs on port 5000)
npm run dev:server

# Terminal 2 - Start the Vite frontend (runs on port 5173)
npm run dev:client
```

Now, open `http://localhost:5173` in your browser.

---

## 📂 Project Structure

```text
plannr/
├── client/                 # React Frontend (Vite)
│   ├── public/             # Static assets & _redirects
│   ├── src/
│   │   ├── components/     # UI Elements & Widgets
│   │   ├── pages/          # React Router Views
│   │   ├── services/       # Axios API integrations
│   │   ├── hooks/          # Custom React Hooks
│   │   ├── context/        # React Context (Auth & Toast)
│   │   └── constants/      # App configurations
│   └── tailwind.config.js
├── server/                 # Express Backend
│   ├── config/             # DB configuration
│   ├── controllers/        # Request handlers
│   ├── middleware/         # Auth and Error validation
│   ├── models/             # Mongoose Schemas (User & Task)
│   ├── routes/             # API Endpoints
│   └── server.js           # Entry point
├── PRD.md                  # Product Requirements Document
├── render.yaml             # Render infrastructure as code
└── package.json            # Root configuration
```

---

## ⚙️ Deployment

This project is configured for easy deployment on **Render**. 
- The backend runs as a Node.js Web Service.
- The frontend is built and served as a Static Site.
The `render.yaml` blueprint is included in the root directory.

---

> Designed & Developed as a modern MERN Stack portfolio project.
