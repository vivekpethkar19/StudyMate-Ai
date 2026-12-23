# StudyMate AI

> **Study smarter. Understand deeper. Achieve more.**

**Live Demo:** Coming soon — see [Deploying to Vercel](#deploying-to-vercel).

StudyMate AI is a full-stack, AI-powered student productivity web application that helps college students transform raw study material into organized, understandable, and interactive learning resources using the **Google Gemini API**.

---

## Project Overview & Problem Statement

College students regularly deal with dense lecture notes, unstructured revision material, and complex academic concepts—often spending more time reformatting notes than actually learning. StudyMate AI solves this by offering a focused, distraction-free study workspace with four purpose-built AI tools backed by structured prompt engineering, input validation, and clean error handling.

---

## Core Features

1. **AI Note Summarizer** (`/summarizer`)
   - Converts long lecture notes or excerpts into a structured summary containing a title, overview, main concepts, numbered key points, key definitions, important keywords, and a revision takeaway.
   - Includes character counter, example notes loader, clear button, clipboard export, and regenerate control.

2. **AI Quiz Generator** (`/quiz`)
   - Generates 5, 10, or 15 multiple-choice questions at Easy, Medium, or Hard difficulty strictly from supplied notes.
   - Interactive single-question player with progress bar, question jump pills, Previous/Next controls, and zero answer leaks prior to submission.
   - Reliable index-based scoring (`correctOptionIndex`) with percentage score, correct/incorrect counts, full explanation breakdown, and Retake Quiz support.

3. **AI Answer Improver** (`/answer-improver`)
   - Refines rough draft exam or homework answers into polished academic responses (Short, Medium, or Detailed) while preserving original meaning.
   - Returns main improvements made, actionable suggestions, and explicitly flags potential factual inaccuracies in a dedicated warning callout.

4. **AI Concept Explainer** (`/explainer`)
   - Breaks down any academic topic (with optional subject area) at Beginner, Intermediate, or Advanced depth.
   - Displays a simple definition, detailed explanation, step-by-step breakdown, real-world example, important terminology, common misconceptions vs. corrections, and five key takeaways.

5. **Premium Dashboard & Settings** (`/`, `/settings`)
   - Dark-mode-first SaaS interface with deep navy surfaces, selective purple/blue/teal/orange accents, responsive desktop sidebar, and collapsible mobile navigation drawer.
   - Optional Light/Dark theme toggle saved in `localStorage`.
   - Real session activity feed persisted locally in the browser (no fake pre-populated data).
   - Live backend & Gemini configuration health check in Settings (without exposing any secrets).

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite, Tailwind CSS v4, React Router v7, Lucide React, Fetch API |
| **Backend** | Node.js, Express 5, `@google/genai` SDK, Zod, Helmet, CORS, `express-rate-limit`, `dotenv` |
| **AI Model** | Google Gemini API (configurable via `GEMINI_MODEL`) with structured JSON output schemas |

---

## Application Architecture

```text
Studymate-ai/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── env.js              # Environment loader & validation limits
│   │   ├── controllers/
│   │   │   └── aiController.js     # Request handlers & response envelopes
│   │   ├── middleware/
│   │   │   ├── errorHandler.js     # Centralized safe error mapping
│   │   │   ├── rateLimiter.js      # API & general rate limiting
│   │   │   └── validateRequest.js  # Zod request validation middleware
│   │   ├── prompts/
│   │   │   ├── explainPrompt.js
│   │   │   ├── improveAnswerPrompt.js
│   │   │   ├── quizPrompt.js
│   │   │   └── summarizePrompt.js
│   │   ├── routes/
│   │   │   └── aiRoutes.js         # /api/ai/* routes
│   │   ├── schemas/
│   │   │   └── aiSchemas.js        # Zod input & AI output schemas
│   │   ├── services/
│   │   │   └── geminiService.js    # @google/genai client & error mapping
│   │   └── server.js               # Express entry point & /api/health
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── dashboard/          # HeroBanner, FeatureCard, RecentActivity
│   │   │   ├── features/           # OutputCard, SegmentedControl, ErrorBanner
│   │   │   ├── layout/             # Sidebar, Header
│   │   │   └── ui/                 # Button, Card, Badge, EmptyState, Skeleton, Toasts
│   │   ├── context/
│   │   │   └── StudyContext.jsx    # Theme, settings, local history & toasts
│   │   ├── data/
│   │   │   ├── examples.js         # Sample study inputs & shared limits
│   │   │   └── features.js         # Feature card metadata
│   │   ├── hooks/
│   │   │   └── useClipboard.js
│   │   ├── layouts/
│   │   │   └── AppLayout.jsx
│   │   ├── pages/
│   │   │   ├── OverviewPage.jsx
│   │   │   ├── SummarizerPage.jsx
│   │   │   ├── QuizGeneratorPage.jsx
│   │   │   ├── AnswerImproverPage.jsx
│   │   │   ├── ConceptExplainerPage.jsx
│   │   │   ├── SettingsPage.jsx
│   │   │   └── NotFoundPage.jsx
│   │   ├── services/
│   │   │   └── api.js              # Typed Fetch wrapper & ApiError
│   │   ├── styles/
│   │   │   └── index.css           # Design tokens, dark/light themes, utilities
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

---

## API Routes

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Reports server health and whether `GEMINI_API_KEY` is configured |
| `POST` | `/api/ai/summarize` | Generates structured note summary |
| `POST` | `/api/ai/quiz` | Generates 5/10/15 structured MCQs |
| `POST` | `/api/ai/improve-answer` | Improves academic answer with feedback & factual check |
| `POST` | `/api/ai/explain` | Generates multi-section concept explanation |

### Response Envelope

Success:
```json
{
  "success": true,
  "data": { ... },
  "message": "Summary generated successfully"
}
```

Failure:
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Study notes cannot be empty or whitespace only."
  }
}
```

---

## Gemini API Integration & Prompt Engineering

- Uses the official **`@google/genai`** JavaScript SDK inside `backend/src/services/geminiService.js`.
- API keys are loaded strictly from `process.env.GEMINI_API_KEY` on the server and **never** exposed to the browser.
- Every AI endpoint sets `responseMimeType: 'application/json'` together with a strict **`responseSchema`**, then double-validates the parsed JSON with **Zod** output schemas before returning data to the client.
- Feature-specific system instructions are stored separately under `backend/src/prompts/` to keep prompt iteration clean and grounded against hallucinations.
- Each prompt explicitly instructs Gemini to remain factually accurate, avoid inventing unsupported facts, and flag misconceptions (especially in Answer Improver and Concept Explainer).

---

## Validation, Security & Error Handling

- **Dual Validation**: Client-side checks mirror server-side Zod schemas (empty/whitespace rejection, min/max lengths, strict enums for quiz count `5|10|15`, difficulty, length, and level).
- **Security**: `helmet` headers, explicit CORS allowlist, `100kb` JSON body limit, `express-rate-limit` (20 AI requests/min per IP), environment-only secrets, and `.env` ignored in Git.
- **Error Mapping**: Cleanly distinguishes `AI_NOT_CONFIGURED`, `AI_AUTH_FAILED`, `AI_RATE_LIMITED`, `AI_MODEL_NOT_FOUND`, `AI_NETWORK_ERROR`, `AI_EMPTY_RESPONSE`, `AI_INVALID_RESPONSE`, `INVALID_JSON`, and `VALIDATION_ERROR` without leaking stack traces or keys.

---

## Getting Started

### Prerequisites
- Node.js 18+ (tested with Node v24)
- A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

### 1. Configure Environment Variables

Create `backend/.env` from the example template:

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:

```env
GEMINI_API_KEY=your_actual_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```

### 2. Install Dependencies

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 3. Run the Backend Server

```bash
cd backend
npm run dev
```

Backend runs at `http://localhost:5000`. Check health at `http://localhost:5000/api/health`.

### 4. Run the Frontend Dev Server

In a second terminal:

```bash
cd frontend
npm run dev
```

Frontend runs at `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`.

### 5. Production Build

```bash
cd frontend
npm run build
```

---

## Deploying to Vercel

This repository is pre-configured for full-stack deployment on **Vercel** (`vercel.json` + `api/index.js`):
- `frontend/dist` is built and served via Vercel's static CDN with SPA fallback routing.
- `/api/*` requests are routed to the Express backend serverless function (`api/index.js` → `backend/src/app.js`) with a 30s timeout.

Steps:
1. Push this repository to GitHub (make sure `backend/.env` is **never** committed—it is listed in `.gitignore`).
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import your GitHub repository (leave Root Directory as `./`).
4. Add these **Environment Variables** in Vercel Project Settings:
   - `GEMINI_API_KEY` = your Google Gemini API key
   - `GEMINI_MODEL` = `gemini-3.5-flash-lite`
5. Click **Deploy**.

---

## Screenshots

> Add screenshots of your running instance here after configuring your Gemini API key:
- Overview Dashboard (Dark & Light Mode)
- AI Note Summarizer output
- AI Quiz Generator player & score breakdown
- AI Answer Improver with factual check note
- AI Concept Explainer step-by-step view
- Mobile navigation drawer

---

## Future Improvements

- PDF / DOCX / TXT file upload support for notes extraction
- Export summaries and quizzes to Markdown or printable PDF
- Full saved-output reopening directly from Recent Activity
- Spaced-repetition flashcard generator
- Optional user authentication with database-backed study history
