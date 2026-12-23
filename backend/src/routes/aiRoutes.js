import { Router } from 'express';
import {
  handleSummarize,
  handleQuiz,
  handleImproveAnswer,
  handleExplain,
} from '../controllers/aiController.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { aiRateLimiter } from '../middleware/rateLimiter.js';
import {
  summarizeRequestSchema,
  quizRequestSchema,
  improveAnswerRequestSchema,
  explainRequestSchema,
} from '../schemas/aiSchemas.js';

const router = Router();

router.use(aiRateLimiter);

router.post('/summarize', validateRequest(summarizeRequestSchema), handleSummarize);
router.post('/quiz', validateRequest(quizRequestSchema), handleQuiz);
router.post(
  '/improve-answer',
  validateRequest(improveAnswerRequestSchema),
  handleImproveAnswer
);
router.post('/explain', validateRequest(explainRequestSchema), handleExplain);

export default router;
