# SolveX – AI Powered Problem Solver 🚀

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-orange.svg)](https://mongodb.com/atlas)

## 📖 Project Description

**SolveX** is an intelligent web platform where users can submit **any type of problem** (technical, career, daily life, study-related) and receive **AI-powered solutions**, **step-by-step guidance**, and smart suggestions. Built with modern full-stack technologies for seamless user experience.

## ✨ Features

### 🧠 Core Problem Solver

- Chat-style interface (ChatGPT-like)
- Keyword detection + optional OpenAI integration
- Step-by-step solutions
- Difficulty assessment
- Smart categories (Coding, Career, Study, Daily Life)

### 👥 User System

- JWT Authentication (Signup/Login)
- Personal Dashboard
- Problem History Tracking
- Bookmark/Favorite Solutions
- Search Previous Problems
- Like/Dislike Feedback

### 🎨 UI/UX

- Modern SaaS design with Tailwind CSS
- Default Dark Mode + Light Toggle
- Responsive (Mobile/Desktop)
- Typing animations & Loading spinners
- Smooth transitions

### 🔧 Backend

- RESTful APIs
- MongoDB Atlas Database
- MVC Architecture
- Secure Auth (bcrypt + JWT)
- Error Handling & Validation

## 🛠️ Tech Stack

| Category     | Technologies                                       |
| ------------ | -------------------------------------------------- |
| **Frontend** | React 18 (Vite), Tailwind CSS, Axios, React Router |
| **Backend**  | Node.js, Express.js, Mongoose                      |
| **Database** | MongoDB Atlas                                      |
| **Auth**     | JWT, bcryptjs                                      |
| **Styling**  | Tailwind CSS, Lucide Icons                         |
| **Other**    | dotenv, cors, nodemon                              |

## 🚀 Quick Setup (5 minutes)

### Prerequisites

- Node.js 18+
- MongoDB Atlas account
- OpenAI API Key (optional for advanced AI)

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/solvex.git
cd solvex
```

### 2. Backend Setup

```bash
cd server
cp .env.example .env
# Edit .env: MONGO_URI, JWT_SECRET, OPENAI_API_KEY (optional)
npm install
npm run dev
```

Backend runs on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd ../client
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

### 4. Environment Variables

Create `.env` in `/server`:

```
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key
OPENAI_API_KEY=your_openai_key (optional)
PORT=5000
```

## 📡 API Endpoints

| Method | Endpoint                  | Description          | Auth |
| ------ | ------------------------- | -------------------- | ---- |
| POST   | `/api/auth/register`      | Create account       | No   |
| POST   | `/api/auth/login`         | Login                | No   |
| GET    | `/api/problems`           | Get all problems     | Yes  |
| POST   | `/api/problems`           | Create problem       | Yes  |
| POST   | `/api/solutions/generate` | Generate AI solution | Yes  |
| GET    | `/api/user/history`       | User problem history | Yes  |

**Base URL:** `http://localhost:5000/api`

## 🧪 Testing

- Register/Login
- Submit problem → Get AI solution
- View dashboard/history
- Search & bookmark

## 🔮 Future Improvements

- Real-time chat (Socket.io)
- Advanced ML models
- Image upload for problems
- Multi-language support
- Mobile App (React Native)

## 📈 Demo

[Live Demo](https://solvex-app.vercel.app) _(coming soon)_

---

**👑 Developed by Jayaditya Malviya**

💙 **Star the repo if you found it useful!**
