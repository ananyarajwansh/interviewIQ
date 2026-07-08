<p align="center">
  <img src="assets/banner.png" alt="InterviewIQ.AI Banner" width="100%" />
</p>

<p align="center">
  <b>Practice smarter. Interview better. Land the job.</b>
</p>

<p align="center">
  <a href="https://interview-iq-frontend-rose.vercel.app">
    <img src="https://img.shields.io/badge/🔗_Live_Demo-Visit_Site-22c55e?style=for-the-badge" alt="Live Demo" />
  </a>
  &nbsp;
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/Supabase-PostgreSQL-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/AI-Gemini_via_OpenRouter-8E75FF?style=for-the-badge" alt="AI" />
</p>

---

An AI-powered mock interview platform that generates **role-specific questions** from your resume, evaluates answers in real-time with **confidence/communication/correctness scoring**, and tracks your growth — all with adaptive difficulty progression.

## ✨ What It Does

<table>
<tr>
<td width="50%">

### 🤖 AI-Powered Interviews
- Generates 5 questions tailored to your **role, experience & resume**
- Progressive difficulty: easy → medium → hard
- HR and Technical interview modes

</td>
<td width="50%">

### 📊 Smart Evaluation
- Scores **confidence, communication & correctness** (0–10)
- Natural human-like feedback on each answer
- Overall performance scoring

</td>
</tr>
<tr>
<td width="50%">

### 🎙️ Real Interview Simulation
- Voice-enabled answers with speech recognition
- Timer-based pressure like real interviews
- AI avatar with video for immersive feel

</td>
<td width="50%">

### 📈 Track Your Growth
- Interview history with visual analytics
- Performance trend charts via Recharts
- Downloadable PDF reports with insights

</td>
</tr>
</table>

## 🛠️ Tech Stack

```
Frontend  →  React 19 · Vite · Tailwind CSS 4 · Redux Toolkit · Framer Motion
Backend   →  Express 5 · Supabase (PostgreSQL) · JWT · Cookie Auth
AI Layer  →  OpenRouter API (Google Gemini) — question gen + answer eval
Payments  →  Razorpay with test mode support
Auth      →  Firebase (Google OAuth) + Developer quick-access
Deploy    →  Vercel (frontend) + Render (backend)
```

## 🚀 Quick Start

```bash
git clone https://github.com/ananyarajwansh/interviewIQ.git && cd interviewIQ
```

**Backend:**
```bash
cd server && npm install
# Create .env with: PORT, JWT_SECRET, OPENROUTER_API_KEY,
# RAZORPAY keys, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, FRONTEND_URL
npm run dev
```

**Frontend:**
```bash
cd client && npm install
# Create .env with: VITE_FIREBASE_* keys, VITE_SERVER_URL, VITE_RAZORPAY_KEY_ID
npm run dev
```

## 📁 Structure

```
├── client/             # React + Vite frontend
│   ├── src/components/    Step1SetUp · Step2Interview · AuthModel · Navbar
│   ├── src/pages/         Home · Auth · InterviewPage · History · Pricing · Report
│   └── src/redux/         User state management
└── server/             # Express API backend
    ├── controllers/       Auth · Interview · Payment · User
    ├── services/          OpenRouter AI integration
    └── models/            Supabase database queries
```

---

<p align="center">
  Built with 💚 by <a href="https://github.com/ananyarajwansh">Ananya Rajwansh</a>
</p>
