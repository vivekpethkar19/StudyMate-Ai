import app from './app.js';
import { env, isGeminiConfigured } from './config/env.js';

app.listen(env.port, () => {
  const configured = isGeminiConfigured();
  console.log(`StudyMate AI backend running on http://localhost:${env.port}`);
  if (!configured) {
    console.warn(
      'Notice: GEMINI_API_KEY is not configured. Copy backend/.env.example to backend/.env and add your key.'
    );
  }
});

export default app;
