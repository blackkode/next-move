# 🚀 Next Move

A simple full-stack productivity app that answers one powerful question:

> “What should I do next?”

Instead of overwhelming users with long task lists, this app gives **one clear action** based on:

- 🎯 Goal
- ⏳ Available time
- ⚡ Energy level

---

## 🧠 Concept

Most people are not lazy — they are stuck.

This app removes decision fatigue by selecting a single meaningful next step.

---

## 🏗 Tech Stack

### Frontend
- React (Vite)
- Axios
- CSS

### Backend
- Node.js
- Express
- CORS

---

## 📂 Project Structure
next-move/
│
├── backend/
│ ├── server.js
│ ├── package.json
│
└── frontend/
├── src/
├── package.json

## ⚙️ How To Run Locally

### 1️⃣ Clone Repository

git clone https://github.com/blackkode/next-move.git
cd next-move


---

### 2️⃣ Start Backend

cd backend
npm install
node server.js


Backend runs on:

http://localhost:5000


---

### 3️⃣ Start Frontend

Open new terminal:

cd frontend
npm install
npm run dev


Frontend runs on:

http://localhost:5173


---

## 🔄 How It Works

1. User enters a goal (e.g., "learn react")
2. Selects available time
3. Selects energy level
4. Frontend sends request to backend
5. Backend filters tasks
6. Returns ONE next action

---

## 🧪 Example

Input:
Goal: learn react
Time: 15 minutes
Energy: Low


Output:
Watch Hooks tutorial
