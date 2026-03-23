# 🚀 Task Manager API (Node.js + Express + MongoDB)

## 📌 Features
- JWT Authentication
- CRUD Tasks
- Clean Architecture
- Mongoose ODM

---

## 🛠️ Setup (Step-by-Step)

### 1. Clone Repo
```
git clone 
cd task-manager-api
```

### 2. Install Dependencies
```
npm install
```

### 3. Setup Environment
Create `.env` file:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskdb
JWT_SECRET=supersecretkey
```

### 4. Run Project
```
npm run dev
```

---

## 📬 API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login

### Tasks
- GET /api/tasks
- POST /api/tasks
- PUT /api/tasks/:id
- DELETE /api/tasks/:id

---

## 🔥 Advanced Improvements
- Pagination
- Role-based access
- Swagger docs
- Docker
