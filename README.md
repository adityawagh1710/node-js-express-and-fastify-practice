# Node.js Express & Fastify Practice

A collection of Node.js projects demonstrating different web frameworks and patterns including Express.js, Fastify, MongoDB, and JWT authentication.

## 📁 Projects Overview

| Project | Framework | Purpose | Port |
|---------|-----------|---------|------|
| [basic-express](basic-express/) | Express + EJS | E-commerce app with MVC | 3000 |
| [express-crud](express-crud/) | Express | REST API (Feed/Posts) | 8080 |
| [fastify-crud](fastify-crud/) | Fastify | File management API | 3000 |
| [task-manager](task-manager/) | Express + MongoDB | Task Manager API with JWT | 5000 |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB (for task-manager and fastify-crud)

### Running a Project

```bash
# Navigate to any project
cd basic-express

# Install dependencies
npm install

# Start the server
npm start
```

---

## 📂 Project Details

### 1. Basic Express (E-commerce App)

A full-featured e-commerce application demonstrating Express.js with server-side rendering.

**Features:**
- Product listing and management
- Shopping cart functionality
- Admin panel for product CRUD
- EJS templating engine
- MVC architecture

**Tech Stack:** Express, EJS, Body Parser, Nodemon

**Routes:**
- `/admin` - Admin routes (product management)
- `/` - Shop routes (product browsing, cart)

**Structure:**
```
basic-express/
├── controllers/    # Request handlers
├── models/        # Data models
├── routes/        # Route definitions
├── views/         # EJS templates
├── public/        # Static assets (CSS, JS)
├── data/          # JSON data files
└── util/          # Utility functions
```

---

### 2. Express CRUD (REST API)

A minimal REST API demonstrating Express.js for building JSON APIs.

**Features:**
- RESTful endpoints
- CORS enabled
- JSON request/response handling

**Tech Stack:** Express, Body Parser

**Endpoints:**
- `/feed` - Feed-related routes

---

### 3. Fastify CRUD (File Management)

A Fastify-based API for file management with MongoDB integration.

**Features:**
- Fastify framework (alternative to Express)
- MongoDB integration
- File upload support (multipart)
- Health check endpoints

**Tech Stack:** Fastify, MongoDB, Dotenv, @fastify/multipart

**Endpoints:**
- `/files` - File CRUD operations
- `/health` - Health check

**Environment Variables:**
```
PORT=3000
MONGO_URI=mongodb://localhost:27017/filesdb
```

---

### 4. Task Manager (Full API)

A production-ready Task Manager API with authentication and clean architecture.

**Features:**
- JWT Authentication
- User registration and login
- Task CRUD operations
- MongoDB with Mongoose ODM
- Error handling middleware
- Morgan logging

**Tech Stack:** Express, Mongoose, JWT, Bcryptjs, CORS, Dotenv

**Endpoints:**
- `/api/auth` - Authentication (register, login)
- `/api/tasks` - Task operations

**Environment Variables:**
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskdb
JWT_SECRET=your-secret-key
```

**Structure:**
```
task-manager/
├── config/        # Database configuration
├── controllers/  # Business logic
├── middleware/   # Auth & error handling
├── models/       # Mongoose schemas
├── routes/       # API routes
└── server.js     # Entry point
```

---

## 🛠️ Common Commands

```bash
# Install all dependencies for a project
cd <project-name>
npm install

# Start in development mode (with nodemon)
npm run dev

# Start in production mode
npm start
```

---

## 📝 License

ISC
