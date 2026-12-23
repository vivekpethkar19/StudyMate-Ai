import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env, isGeminiConfigured } from './config/env.js';
import aiRoutes from './routes/aiRoutes.js';
import { generalRateLimiter } from './middleware/rateLimiter.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();

// Trust Vercel / reverse-proxy forwarded IP headers for rate limiting
if (process.env.VERCEL || env.nodeEnv === 'production') {
  app.set('trust proxy', 1);
}

app.use(helmet());

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow same-origin / server-to-server / curl requests without an Origin header
      if (!origin) return callback(null, true);
      if (env.clientOrigins.includes(origin)) return callback(null, true);
      return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  })
);

app.use(express.json({ limit: '100kb' }));
app.use(generalRateLimiter);

// Health endpoint for diagnostics (never exposes secrets)
app.get('/api/health', (_req, res) => {
  const configured = isGeminiConfigured();
  res.status(200).json({
    success: true,
    data: {
      status: 'ok',
      aiConfigured: configured,
      model: configured ? env.geminiModel : null,
      timestamp: new Date().toISOString(),
    },
    message: configured
      ? 'StudyMate AI API is running and Gemini is configured.'
      : 'StudyMate AI API is running, but GEMINI_API_KEY is not configured yet.',
  });
});

app.use('/api/ai', aiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
