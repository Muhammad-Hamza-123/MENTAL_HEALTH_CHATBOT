# 🧠 Mental Health Chatbot

A full-stack AI-powered Mental Health Support Chatbot designed to provide compassionate, supportive, and accessible conversational assistance. This project evolved from **local fine-tuned GPT-2 & Falcon-7B experiments** to a **production-ready MERN-stack web application** powered by the **OpenRouter LLM API**.

---

## ✨ Key Features

- **Empathetic AI Conversations**: Provides kind, supportive, and concise mental health guidance.
- **User Authentication**: Secure registration and login system using JWT (`jsonwebtoken`) and `bcryptjs` password hashing.
- **Conversation Persistence**: Stores user chat history in MongoDB via Mongoose.
- **Security & Rate Limiting**:
  - HTTP security headers with `helmet`.
  - Global rate limiting (`100` requests / 15 min) and per-user chat rate limiting (`7` requests / 15 min) using `express-rate-limit`.
  - Input sanitization and CORS protection.
- **Dual AI Architecture**:
  - **Production Backend**: Integrates with **OpenRouter API** (`deepseek/deepseek-r1-0528-qwen3-8b:free`) for fast, high-quality, and reliable responses.
  - **Local ML Experiments (`ml-model/`)**: Includes a FastAPI microservice serving a locally fine-tuned **GPT-2** model (`gpt2-mental-health`) and a CLI script for **Falcon-7B-Instruct** (`tiiuae/falcon-7b-instruct`).

---

## 🏗️ Project Architecture

```text
MENTAL_HEALTH_CHATBOT/
├── client/                          # React 19 frontend (Create React App, React Router v7, Axios)
├── server/                          # Node.js + Express backend
│   ├── controller/                  # Route controllers
│   ├── middleware/                  # JWT authentication middleware
│   ├── models/                      # Mongoose schemas (User, Conversation)
│   ├── routes/                      # API routes (/api/auth, /api/chat)
│   └── server.js                    # Express app entry point & MongoDB connection
└── ml-model/
    └── mental-health-chatbot/       # Local LLM experiments
        ├── main.py                  # FastAPI server for fine-tuned GPT-2 model
        └── chatbot.py               # Hugging Face Falcon-7B-Instruct inference script
```

---

## 🛠️ Tech Stack

- **Frontend**: React 19, React Router DOM v7, Axios
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT, Bcryptjs, Helmet, Express Rate Limit
- **AI / LLM**:
  - **Production**: OpenRouter API (`deepseek/deepseek-r1-0528-qwen3-8b:free`)
  - **ML / Local**: Python, FastAPI, PyTorch, Hugging Face `transformers` (Fine-tuned GPT-2 & Falcon-7B-Instruct)

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18+ recommended) & **npm**
- **MongoDB** (local instance or MongoDB Atlas URI)
- **OpenRouter API Key** (for the Node.js chat backend)
- **Python 3.9+** (optional, for running the local GPT-2 FastAPI server)

### 1. Backend Setup (`server/`)

```bash
cd server
npm install
```

Create a `.env` file in `server/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
```

Start the backend server:

```bash
npm start
```

### 2. Frontend Setup (`client/`)

```bash
cd client
npm install
npm start
```

The React app will run on `http://localhost:3000`.

### 3. Local GPT-2 Model Server (Optional, `ml-model/`)

```bash
cd ml-model/mental-health-chatbot
pip install fastapi uvicorn transformers torch
uvicorn main:app --reload --port 8000
```

> **Note**: Update `model_path` in `main.py` to point to your local fine-tuned `gpt2-mental-health` weights directory.

---

## ⚠️ Disclaimer

This chatbot is intended for informational and emotional support purposes only and is **not** a substitute for professional medical advice, diagnosis, or treatment. If you are experiencing a mental health crisis, please contact a qualified healthcare provider or local emergency services.
