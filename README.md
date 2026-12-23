# StudyMate AI

> **Study smarter. Understand deeper. Achieve more.**
>
> An AI-powered study workspace for turning course material into summaries, quizzes, polished answers, and clear explanations.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Open%20StudyMate%20AI-6d5dfc?style=for-the-badge)](https://studymate-ai-taupe.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-StudyMate--Ai-181717?style=for-the-badge&logo=github)](https://github.com/vivekpethkar19/StudyMate-Ai)

StudyMate AI is a full-stack student productivity app built with React, Express, and the Google Gemini API. It turns notes and academic questions into structured, interactive learning resources. Gemini credentials stay on the server and are never exposed to the browser.

---

## Contents

- [Features](#core-features)
- [Technology](#technology-stack)
- [Architecture](#application-architecture)
- [API](#api-routes)
- [Security and validation](#validation-security--error-handling)
- [Run locally](#getting-started)
- [Deploy to Vercel](#deploying-to-vercel)
- [Future improvements](#future-improvements)

## Why StudyMate AI?

Dense lecture notes, unstructured revision material, and difficult concepts can make studying feel like more organizing than learning. StudyMate AI brings four focused AI tools into one distraction-free workspace, with validated inputs, structured outputs, and clear error handling.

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

- Node.js 18 or newer (the project has been tested with Node.js 24)
- npm
- A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)

### 1. Install dependencies

From the repository root:

```sh
npm install --prefix backend
npm install --prefix frontend
```

### 2. Configure the backend

Create `backend/.env` from `backend/.env.example` (PowerShell):

```powershell
Copy-Item backend/.env.example backend/.env
```

Then edit `backend/.env` and set your own key:

```env
GEMINI_API_KEY=your_google_ai_studio_key
GEMINI_MODEL=gemini-3.5-flash-lite
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```

Never commit `.env` files or real API keys. For local development, the frontend uses Vite's `/api` proxy to reach the backend.

### 3. Start the app

Run each command from the repository root in a separate terminal:

```sh
npm run dev:backend
```

```sh
npm run dev:frontend
```

Open the frontend at [http://localhost:5173](http://localhost:5173). The backend runs at [http://localhost:5000](http://localhost:5000).

Check backend and Gemini configuration at [http://localhost:5000/api/health](http://localhost:5000/api/health).

### 4. Create a production build

```sh
npm run build
```

The build is written to `frontend/dist`.

---

## Deploying to Vercel

This repository is configured for full-stack deployment on **Vercel** through `vercel.json` and `api/index.js`:

- The frontend is built into `frontend/dist` and served as a static site with SPA routing.
- `/api/*` requests are routed to the Express serverless function (`api/index.js` → `backend/src/app.js`).

Steps:
1. Push the repository to GitHub and import it from [Vercel](https://vercel.com/new).
2. Set the **Root Directory** to `./` and the **Framework Preset** to **Other**. This repository contains both a frontend and backend; selecting the root preset lets Vercel use the existing root `vercel.json`.
3. Add `GEMINI_API_KEY` and `GEMINI_MODEL` (`gemini-3.5-flash-lite`) as Vercel environment variables. Enable them for Production (and Preview if needed). Never put the key in frontend variables such as `VITE_*`.
4. Deploy. The configured build command is `npm run build`, with output in `frontend/dist`.
5. Verify the deployment at `/api/health`. It should report `"aiConfigured": true` once the key is available to the deployed function.

When you add or change an environment variable, redeploy so the new value is available to the serverless function.

The current production deployment is [studymate-ai-taupe.vercel.app](https://studymate-ai-taupe.vercel.app).

## Troubleshooting

- **`aiConfigured: false`** at `/api/health`: check that `GEMINI_API_KEY` has a non-empty value in Vercel's Production environment, then redeploy.
- **`AI_AUTH_FAILED`** from an AI endpoint: verify the key in Google AI Studio and replace it in Vercel if it was revoked or copied incorrectly.
- **`AI_MODEL_NOT_FOUND`**: check that `GEMINI_MODEL` names a model available to your API key.
- **Vercel import detects multiple applications**: keep the repository root as the project root and select the **Other** preset so the root `vercel.json` is used.

---

## Future Improvements

- PDF / DOCX / TXT file upload support for notes extraction
- Export summaries and quizzes to Markdown or printable PDF
- Full saved-output reopening directly from Recent Activity
- Spaced-repetition flashcard generator
- Optional user authentication with database-backed study history
