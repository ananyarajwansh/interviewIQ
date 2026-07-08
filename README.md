# 🎯 InterviewIQ.AI

> Practice smarter. Interview better. Land the job.

AI-powered mock interview platform that generates role-specific questions, evaluates your answers in real-time, and tracks your progress — all with adaptive difficulty.

🔗 **[Live Demo](https://interview-iq-frontend-rose.vercel.app)**

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🤖 **AI Question Generation** | Role & experience-based questions with progressive difficulty |
| 🎙️ **Voice Interview Mode** | Speak your answers with real-time timer simulation |
| 📄 **Resume Parsing** | Upload your resume — get personalized project-based questions |
| 📊 **Smart Evaluation** | AI scores confidence, communication & correctness (0-10) |
| 📈 **History & Analytics** | Track performance trends with visual charts |
| 📝 **PDF Reports** | Download detailed interview reports with improvement insights |
| 🔐 **Google + Dev Auth** | Firebase Google login or quick developer access |
| 💳 **Credits System** | Razorpay-integrated payment for premium sessions |

## 🧪 Interview Modes

- **Technical** — Deep technical questions based on your role & skills
- **HR** — Behavioral and communication-focused evaluation

---

## 🛠️ Tech Stack

**Frontend** — React 19 · Vite · Tailwind CSS 4 · Redux Toolkit · Framer Motion · Recharts  
**Backend** — Express 5 · Supabase (PostgreSQL) · JWT Auth · Cookie Sessions  
**AI** — OpenRouter API (Gemini) for question generation & answer evaluation  
**Payments** — Razorpay integration with test mode support  
**Deployment** — Vercel (frontend) · Render (backend)

---

## 🚀 Quick Start

```bash
# Clone
git clone https://github.com/ananyarajwansh/interviewIQ.git
cd interviewIQ

# Backend
cd server
npm install
cp .env.example .env   # Add your keys
npm run dev

# Frontend (new terminal)
cd client
npm install
npm run dev
```

### Environment Variables

**Server** (`.env`)
```
PORT=8000
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_key
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_key
FRONTEND_URL=http://localhost:5173
```

**Client** (`.env`)
```
VITE_FIREBASE_APIKEY=your_firebase_key
VITE_FIREBASE_AUTHDOMAIN=your_app.firebaseapp.com
VITE_FIREBASE_PROJECTID=your_project_id
VITE_SERVER_URL=http://localhost:8000
VITE_RAZORPAY_KEY_ID=your_razorpay_key
```

---

## 📁 Project Structure

```
interviewIQ/
├── client/          # React frontend (Vite)
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Route pages
│   │   ├── redux/        # State management
│   │   └── utils/        # Helpers
│   └── vercel.json       # SPA routing config
└── server/          # Express backend
    ├── controllers/      # Route handlers
    ├── routes/           # API routes
    ├── services/         # AI & business logic
    ├── models/           # Supabase queries
    └── middlewares/      # Auth middleware
```

---

## 📄 License

MIT © [Ananya Rajwansh](https://github.com/ananyarajwansh)
