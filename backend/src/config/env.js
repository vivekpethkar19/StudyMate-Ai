import dotenv from 'dotenv';

dotenv.config();

const parseOrigins = (raw) => {
  const defaults = ['http://localhost:5173', 'http://127.0.0.1:5173'];
  const configured = raw && raw.trim()
    ? raw
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean)
    : defaults;

  if (process.env.VERCEL_URL) {
    configured.push(`https://${process.env.VERCEL_URL}`);
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    configured.push(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }
  return Array.from(new Set(configured));
};

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  geminiApiKey: (process.env.GEMINI_API_KEY || '').trim(),
  geminiModel: (process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim(),
  clientOrigins: parseOrigins(process.env.CLIENT_ORIGIN),
};

export const isGeminiConfigured = () => {
  if (!env.geminiApiKey) return false;
  const lower = env.geminiApiKey.toLowerCase();
  if (
    lower === 'your_api_key_here' ||
    lower === 'your_gemini_api_key' ||
    lower.startsWith('replace_with')
  ) {
    return false;
  }
  return true;
};

export const LIMITS = {
  MAX_NOTES_LENGTH: 20000,
  MIN_NOTES_LENGTH: 20,
  MAX_QUESTION_LENGTH: 2000,
  MIN_QUESTION_LENGTH: 5,
  MAX_ANSWER_LENGTH: 10000,
  MIN_ANSWER_LENGTH: 5,
  MAX_TOPIC_LENGTH: 200,
  MIN_TOPIC_LENGTH: 2,
  MAX_SUBJECT_LENGTH: 120,
};
