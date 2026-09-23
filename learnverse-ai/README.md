# LearnVerse AI – Intelligent Personalized Learning Ecosystem

LearnVerse AI is a full-stack, intelligent personalized learning platform designed for academic review and demonstration. It integrates Retrieval-Augmented Generation (RAG) AI tutoring, PDF material ingestion, automated notes generation, interactive flashcards, adaptive MCQ quizzes, explainable topic mastery recommendations, voice assistance, collaborative study groups, gamification, and career guidance.

---

## 1. Project Architecture

```
React Frontend (Vite + Tailwind CSS + Recharts)
             ↓  (REST API / JWT Auth)
Spring Boot 3 REST API Backend (Java 17 + Spring Data JPA + H2 / PostgreSQL)
             ↓  (Inter-service REST calls)
FastAPI AI Service (Python 3.13 + PyPDF2 + ChromaDB Vector Store + Gemini API)
```

---

## 2. Directory Structure

```
learnverse-ai/
├── frontend/             # React + Vite + Tailwind CSS + React Router
│   ├── src/
│   │   ├── components/   # ProtectedRoute & Navigation Guards
│   │   ├── context/      # AuthContext & State Management
│   │   ├── layouts/      # AppLayout & CourseLayout Sub-Navigation
│   │   ├── pages/        # All 30+ Public, Student, Course & Admin Pages
│   │   ├── routes/       # Centralized AppRoutes Configuration
│   │   └── services/     # Axios API Client
├── backend/              # Spring Boot REST API
│   └── src/main/
│       ├── java/com/learnverse/ (controllers, entities, repositories, security)
│       └── resources/application.properties
├── ai-service/           # Python FastAPI AI RAG Engine
│   └── app/              # PDF Ingestion, VectorStore & Gemini Prompting
├── README.md
└── .gitignore
```

---

## 3. Running the Services

### A. Frontend (React + Vite)
```bash
cd learnverse-ai/frontend
npm install
npm run dev
```
Accessible at: `http://localhost:3000`

### B. Python AI Service (FastAPI)
```bash
cd learnverse-ai/ai-service
python -m uvicorn app.main:app --port 8000 --reload
```
Health Check: `http://localhost:8000/health`

### C. Main Backend (Spring Boot Maven)
```bash
cd learnverse-ai/backend
mvn spring-boot:run
```
REST API Base: `http://localhost:8080/api`

---

## 4. Academic Demonstration Journey

1. **Landing Page (`/`)**: View feature overview and click **Get Started Free**.
2. **Registration / Login (`/register`, `/login`)**: Register a student account or login.
3. **Student Dashboard (`/dashboard`)**: View streak counter, active courses, recent materials, and recommended next action.
4. **Course Management (`/courses/new`)**: Create course **Natural Language Processing**.
5. **PDF Ingestion (`/courses/c-nlp-101/materials`)**: Upload `NLP_Unit_1_Fundamentals.pdf`. View status transition: `UPLOADING` → `PROCESSING` → `READY`.
6. **RAG AI Tutor (`/courses/c-nlp-101/tutor`)**: Ask *"What is stemming?"* or use **Voice Mode**. View grounded AI answer with page number citations.
7. **AI Notes Generator (`/courses/c-nlp-101/notes`)**: Generate Detailed Notes for topic *Stemming and Lemmatization*.
8. **Interactive Flashcards (`/courses/c-nlp-101/flashcards`)**: Flip cards, shuffle deck, and mark *Known / Mastered*.
9. **Adaptive Quiz Attempt (`/courses/c-nlp-101/quizzes`)**: Generate & attempt 5 MCQ questions. Submit to calculate score & view explanations.
10. **Topic Mastery & Recommendations (`/courses/c-nlp-101/recommendations`)**: Identify weak topics (<50% accuracy) and follow direct revision links.
11. **Learning Analytics (`/analytics`)**: View Recharts score trends and topic breakdown graphs.
12. **Career Guidance Hub (`/career`)**: Upload resume to **Resume Analyzer**, perform **Skill Gap Analysis**, and practice **Mock Interviews**.

---

## 5. Security & Isolation

- **JWT Token Authentication**: Validated on all protected Spring Boot endpoints.
- **Multi-Tenant Vector Isolation**: ChromaDB similarity search enforces strict `user_id` and `course_id` filtering metadata.
- **Ground Truth Protection**: Prevents AI hallucinations by constraining prompts to verified uploaded PDF text chunks.
