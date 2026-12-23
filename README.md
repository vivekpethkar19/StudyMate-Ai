# 🎓 StudyMate AI

### Study smarter. Understand deeper. Achieve more.

An AI-powered study workspace that transforms course material into structured summaries, interactive quizzes, improved academic answers, and easy-to-understand concept explanations.

<p align="center">
  <a href="https://studymate-ai-taupe.vercel.app/"><strong>🚀 Live Demo</strong></a>
  &nbsp; • &nbsp;
  <a href="https://github.com/YOUR_USERNAME/YOUR_REPOSITORY"><strong>💻 GitHub Repository</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" alt="Express 5" />
  <img src="https://img.shields.io/badge/Google-Gemini_API-4285F4?logo=google&logoColor=white" alt="Gemini API" />
  <img src="https://img.shields.io/badge/Deployed-Vercel-000000?logo=vercel&logoColor=white" alt="Vercel" />
</p>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Why StudyMate AI?](#-why-studymate-ai)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Technology Stack](#-technology-stack)
- [Application Architecture](#-application-architecture)
- [How AI Integration Works](#-how-ai-integration-works)
- [API Documentation](#-api-documentation)
- [Security and Validation](#-security-and-validation)
- [Getting Started](#-getting-started)
- [Deployment on Vercel](#-deployment-on-vercel)
- [Troubleshooting](#-troubleshooting)
- [Future Improvements](#-future-improvements)

---

## 🌟 Overview

**StudyMate AI** is a full-stack student productivity application built using React, Express, and the Google Gemini API.

It provides four focused AI-powered tools in one workspace, helping students spend less time organizing study material and more time understanding it.

Users can:

- Convert lengthy notes into structured summaries.
- Generate multiple-choice quizzes from their study material.
- Improve academic answers while preserving their original meaning.
- Understand difficult academic concepts through step-by-step explanations.

The application uses a separate backend to communicate with Gemini, ensuring API credentials are never exposed to the frontend.

**Live Application:** [https://studymate-ai-taupe.vercel.app/](https://studymate-ai-taupe.vercel.app/)

---

## 💡 Why StudyMate AI?

Students often deal with lengthy lecture notes, unstructured revision material, and concepts that are difficult to understand.

StudyMate AI addresses these challenges through a simple workflow:

1. **Input:** Provide notes, an academic answer, or a topic.
2. **Process:** The backend validates the request and sends a feature-specific prompt to Gemini.
3. **Generate:** Gemini returns structured content in JSON format.
4. **Validate:** The backend checks the generated response before sending it to the frontend.
5. **Learn:** The student receives readable, organized, and actionable learning material.

The goal is to make everyday studying more organized, interactive, and effective.

---

## ✨ Features

### 1. AI Note Summarizer

**Route:** `/summarizer`

Transforms lengthy lecture notes and study material into structured revision content.

**Key capabilities:**
- Generates a title and overview.
- Extracts main concepts and numbered key points.
- Identifies important definitions and keywords.
- Provides a revision takeaway.
- Includes a character counter and example notes.
- Supports copying generated content and regenerating summaries.

### 2. AI Quiz Generator

**Route:** `/quiz`

Creates interactive multiple-choice quizzes using the student's supplied notes.

**Key capabilities:**
- Generates 5, 10, or 15 questions.
- Supports Easy, Medium, and Hard difficulty levels.
- Generates questions grounded in the supplied study material.
- Provides a single-question interactive quiz experience.
- Includes progress tracking, question navigation, and Previous/Next controls.
- Prevents answer exposure before submission.
- Calculates scores using `correctOptionIndex`.
- Displays percentage scores, correct/incorrect counts, and explanations.
- Supports quiz retakes.

### 3. AI Answer Improver

**Route:** `/answer-improver`

Improves rough academic answers while preserving the original meaning.

**Key capabilities:**
- Supports Short, Medium, and Detailed response lengths.
- Improves clarity, grammar, structure, and academic tone.
- Displays the main improvements made.
- Provides actionable suggestions.
- Flags potential factual inaccuracies in a dedicated warning section.

### 4. AI Concept Explainer

**Route:** `/explainer`

Makes difficult academic topics easier to understand.

**Key capabilities:**
- Supports Beginner, Intermediate, and Advanced explanation levels.
- Accepts an optional subject area for better context.
- Provides a simple definition and detailed explanation.
- Includes a step-by-step breakdown.
- Gives real-world examples.
- Highlights important terminology.
- Explains common misconceptions and their corrections.
- Provides five key takeaways.

### 5. Dashboard and Settings

**Routes:** `/` and `/settings`

A responsive workspace designed to make the four AI tools easy to access.

**Key capabilities:**
- Dark-mode-first dashboard with a modern SaaS interface.
- Responsive desktop sidebar and collapsible mobile navigation.
- Optional Light/Dark theme toggle.
- Theme preferences saved in browser `localStorage`.
- Recent activity feed persisted locally.
- Live backend and Gemini configuration health check.
- Toast notifications and reusable UI components.

---

## 🖼️ Screenshots

Add screenshots of your actual deployed application in the `screenshots/` folder.

| Dashboard | Note Summarizer |
|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![Summarizer](screenshots/summarizer.png) |

| Quiz Generator | Concept Explainer |
|---|---|
| ![Quiz Generator](screenshots/quiz-generator.png) | ![Concept Explainer](screenshots/concept-explainer.png) |

You can add more screenshots for the Answer Improver and Settings pages.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS v4 |
| Routing | React Router v7 |
| UI Icons | Lucide React |
| Backend | Node.js, Express 5 |
| AI Integration | Google Gemini API, `@google/genai` |
| Validation | Zod |
| Security | Helmet, CORS, express-rate-limit |
| Environment Management | dotenv |
| API Communication | Fetch API |
| Deployment | Vercel |

---

## 🏗️ Application Architecture

StudyMate AI follows a frontend-backend architecture.

```text
                 STUDENT
                    |
                    v
          REACT FRONTEND (VITE)
                    |
                    v
             API REQUEST
                    |
                    v
          EXPRESS BACKEND
                    |
          +---------+---------+
          |                   |
          v                   v
    ZOD VALIDATION       AI PROMPTS
                              |
                              v
                       GEMINI SERVICE
                              |
                              v
                       GOOGLE GEMINI
                              |
                              v
                     STRUCTURED JSON
                              |
                              v
                    OUTPUT VALIDATION
                              |
                              v
                     REACT FRONTEND
                              |
                              v
                     STUDENT RESULTS
```

### Project Structure

```text
studymate-ai/
│
├── api/
│   └── index.js
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── env.js
│   │   ├── controllers/
│   │   │   └── aiController.js
│   │   ├── middleware/
│   │   │   ├── errorHandler.js
│   │   │   ├── rateLimiter.js
│   │   │   └── validateRequest.js
│   │   ├── prompts/
│   │   │   ├── explainPrompt.js
│   │   │   ├── improveAnswerPrompt.js
│   │   │   ├── quizPrompt.js
│   │   │   └── summarizePrompt.js
│   │   ├── routes/
│   │   │   └── aiRoutes.js
│   │   ├── schemas/
│   │   │   └── aiSchemas.js
│   │   ├── services/
│   │   │   └── geminiService.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── dashboard/
│   │   │   ├── features/
│   │   │   ├── layout/
│   │   │   └── ui/
│   │   ├── context/
│   │   │   └── StudyContext.jsx
│   │   ├── data/
│   │   │   ├── examples.js
│   │   │   └── features.js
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
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── vercel.json
├── package.json
└── README.md
```

---

## 🤖 How AI Integration Works

StudyMate AI uses the official Google GenAI JavaScript SDK through the backend.

### Prompt Engineering

Each AI feature has its own dedicated prompt file inside:

```text
backend/src/prompts/
```

This keeps prompt instructions organized and makes individual AI features easier to maintain and improve.

The prompts are designed to:

- Define the AI's role and task clearly.
- Specify the expected response structure.
- Keep generated content relevant to the supplied input.
- Avoid unsupported facts and invented information.
- Return consistent, structured results.
- Flag potential inaccuracies where appropriate.

### Structured JSON Generation

The Gemini service requests JSON output using:

```javascript
responseMimeType: "application/json"
```

A response schema is also provided to guide the expected output format.

After generation, the backend parses and validates the result using Zod output schemas before returning it to the frontend.

This improves consistency and makes the generated content easier for the UI to display.

---

## 🔌 API Documentation

The backend exposes the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Checks backend health and Gemini configuration |
| POST | `/api/ai/summarize` | Generates structured notes summaries |
| POST | `/api/ai/quiz` | Generates multiple-choice quizzes |
| POST | `/api/ai/improve-answer` | Improves academic answers |
| POST | `/api/ai/explain` | Generates structured concept explanations |

### Standard Success Response

```json
{
  "success": true,
  "data": {
    "...": "Generated result"
  },
  "message": "Summary generated successfully"
}
```

### Standard Error Response

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Study notes cannot be empty or whitespace only."
  }
}
```

The response envelope provides a consistent structure for handling successful requests and errors across the application.

---

## 🔐 Security and Validation

Security and reliable input handling are important parts of StudyMate AI.

### Input Validation

- Client-side validation for immediate user feedback.
- Server-side validation using Zod.
- Empty and whitespace-only input rejection.
- Minimum and maximum input length checks.
- Strict validation of quiz counts, difficulty levels, and response options.

### Backend Security

- Helmet security headers.
- Explicit CORS allowlist.
- JSON request body limit of 100 KB.
- Rate limiting of 20 AI requests per minute per IP.
- Environment-based API credentials.
- `.env` files excluded from Git.

### Error Handling

The backend maps common failures into readable error responses, including:

- `AI_NOT_CONFIGURED`
- `AI_AUTH_FAILED`
- `AI_RATE_LIMITED`
- `AI_MODEL_NOT_FOUND`
- `AI_NETWORK_ERROR`
- `AI_EMPTY_RESPONSE`
- `AI_INVALID_RESPONSE`
- `INVALID_JSON`
- `VALIDATION_ERROR`

The centralized error handler avoids exposing internal stack traces or sensitive API credentials to users.

---

## 🚀 Getting Started

Follow these steps to run StudyMate AI locally.

### Prerequisites

Make sure you have:

- Node.js 18 or newer.
- npm.
- A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/).

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git

cd studymate-ai
```

### 2. Install Dependencies

From the repository root:

```bash
npm install --prefix backend

npm install --prefix frontend
```

### 3. Configure Environment Variables

Create the backend environment file.

**PowerShell:**

```powershell
Copy-Item backend/.env.example backend/.env
```

Open `backend/.env` and configure:

```env
GEMINI_API_KEY=your_google_ai_studio_key
GEMINI_MODEL=gemini-3.5-flash-lite
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
```

Never commit your actual `.env` file or expose your Gemini API key in frontend variables such as `VITE_*`.

For local development, the Vite proxy forwards frontend API requests to the backend.

### 4. Start the Backend and Frontend

Open two separate terminals from the repository root.

**Terminal 1 — Backend**

```bash
npm run dev:backend
```

**Terminal 2 — Frontend**

```bash
npm run dev:frontend
```

Open the application:

```text
http://localhost:5173
```

Backend address:

```text
http://localhost:5000
```

Check backend health:

```text
http://localhost:5000/api/health
```

### 5. Build for Production

Run:

```bash
npm run build
```

The production frontend build is generated inside:

```text
frontend/dist
```

---

## ☁️ Deployment on Vercel

StudyMate AI is configured for full-stack deployment on Vercel using `vercel.json` and `api/index.js`.

### Deployment Configuration

- The frontend is built into `frontend/dist`.
- Static frontend files are served through Vercel.
- `/api/*` requests are routed to the Express serverless function.
- `api/index.js` connects to `backend/src/app.js`.

### Deployment Steps

1. Push the project repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com/).
3. Set the Root Directory to `./`.
4. Select **Other** as the Framework Preset.
5. Add the required environment variables:

```env
GEMINI_API_KEY=your_google_ai_studio_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

6. Enable the variables for Production and Preview if required.
7. Deploy the project.

The configured build command is:

```bash
npm run build
```

The output directory is:

```text
frontend/dist
```

### Verify Deployment

After deployment, visit:

[https://studymate-ai-taupe.vercel.app/api/health](https://studymate-ai-taupe.vercel.app/api/health)

The health endpoint should report:

```json
{
  "aiConfigured": true
}
```

The exact response may contain additional fields.

**Important:** If you add or change an environment variable in Vercel, redeploy the application so the updated configuration becomes available to the serverless function.

---

## 🧰 Troubleshooting

| Issue | Possible Solution |
|---|---|
| `aiConfigured: false` | Check that `GEMINI_API_KEY` is configured in Vercel Production and redeploy. |
| `AI_AUTH_FAILED` | Verify your Gemini API key and replace it if it has been revoked or copied incorrectly. |
| `AI_MODEL_NOT_FOUND` | Check that the configured model is available to your API key. |
| API requests fail | Check the backend deployment, API routes, and Vercel function logs. |
| Vercel detects multiple applications | Use the repository root as the project directory and select the Other preset. |

---

## 🔮 Future Improvements

Some features planned for future versions include:

- PDF, DOCX, and TXT file uploads for study material extraction.
- Export summaries and quizzes to Markdown or printable PDF.
- Reopen saved outputs directly from Recent Activity.
- Spaced-repetition flashcard generation.
- Optional user authentication.
- Database-backed study history and saved resources.

---

## 🎯 Project Highlights

StudyMate AI demonstrates practical full-stack application development and integration of generative AI into a real-world student use case.

Key learning areas include:

- Building a responsive React application.
- Developing REST APIs using Express.
- Integrating the Google Gemini API.
- Designing feature-specific prompts.
- Generating and validating structured AI responses.
- Implementing input validation and error handling.
- Protecting API credentials using environment variables.
- Deploying a full-stack application on Vercel.

---

## 👨‍💻 Author

**Developed as an AI Engineer internship project.**

StudyMate AI explores how generative AI can make learning more accessible, organized, and interactive.

### ⭐ Support

If you find this project interesting, consider giving the repository a ⭐ on GitHub!

**StudyMate AI — Study smarter. Understand deeper. Achieve more.**
