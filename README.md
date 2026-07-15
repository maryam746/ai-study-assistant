# 🎓 AI Study Assistant

A full-stack AI-powered web application that helps students learn more effectively. Built with **React + Vite** (frontend), **FastAPI** (backend), and **Claude AI** (Anthropic API).

## ✨ Features

- **💬 Ask a Question** — Ask any question on any topic and get a clear AI-generated answer
- **📝 Summarize Notes** — Paste lecture notes or textbook content and get a structured summary
- **🧠 Generate Quiz** — Generate multiple choice questions on any topic to test your knowledge

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | FastAPI, Python 3.11 |
| AI | Anthropic Claude API |
| Containerization | Docker |
| Deployment | Vercel (frontend), Render (backend) |

## 📁 Project Structure

```
ai-study-assistant/
├── backend/
│   ├── app/
│   │   └── main.py        # FastAPI routes
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AskQuestion.jsx
│   │   │   ├── Summarize.jsx
│   │   │   └── Quiz.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Python 3.11+
- Node.js 18+
- Anthropic API key → [console.anthropic.com](https://console.anthropic.com)

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Add your ANTHROPIC_API_KEY to .env
uvicorn app.main:app --reload
```

Backend runs at `http://localhost:8000`

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# .env already points to localhost:8000
npm run dev
```

Frontend runs at `http://localhost:5173`

### Run with Docker

```bash
cd backend
docker build -t ai-study-assistant-backend .
docker run -p 8000:8000 --env-file .env ai-study-assistant-backend
```

## 🌐 Deployment

**Frontend → Vercel:**
```bash
cd frontend && npm run build
# Push to GitHub and connect to Vercel
```

**Backend → Render:**
- Connect your GitHub repo to Render
- Set `ANTHROPIC_API_KEY` as an environment variable
- Set start command: `uvicorn app.main:app --host 0.0.0.0 --port 8000`

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Health check |
| POST | `/ask` | Ask a question on a topic |
| POST | `/summarize` | Summarize notes |
| POST | `/quiz` | Generate a quiz |

## 👩‍💻 Author

**Maryam Saleem** — CS Undergraduate at FAST NUCES Karachi

- Portfolio: [maryam746.github.io](https://maryam746.github.io/https-maryam746.github.io-ai-portfolio/)
- GitHub: [github.com/maryam746](https://github.com/maryam746)
- LinkedIn: [linkedin.com/in/maryam-saleem-](https://www.linkedin.com/in/maryam-saleem-/)
