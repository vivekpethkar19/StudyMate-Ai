import { GoogleGenAI, Type } from '@google/genai';
import { env, isGeminiConfigured } from '../config/env.js';
import {
  SUMMARIZE_SYSTEM_INSTRUCTION,
  buildSummarizePrompt,
} from '../prompts/summarizePrompt.js';
import {
  QUIZ_SYSTEM_INSTRUCTION,
  buildQuizPrompt,
} from '../prompts/quizPrompt.js';
import {
  IMPROVE_ANSWER_SYSTEM_INSTRUCTION,
  buildImproveAnswerPrompt,
} from '../prompts/improveAnswerPrompt.js';
import {
  EXPLAIN_SYSTEM_INSTRUCTION,
  buildExplainPrompt,
} from '../prompts/explainPrompt.js';
import {
  summarizeOutputSchema,
  quizOutputSchema,
  improveAnswerOutputSchema,
  explainOutputSchema,
} from '../schemas/aiSchemas.js';

export class AppError extends Error {
  constructor(statusCode, code, message, details = undefined) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

let cachedClient = null;
let cachedApiKey = null;

const getGeminiClient = () => {
  if (!isGeminiConfigured()) {
    throw new AppError(
      503,
      'AI_NOT_CONFIGURED',
      'Gemini API key is not configured on the server. Add a valid GEMINI_API_KEY in backend/.env and restart the backend.'
    );
  }
  if (!cachedClient || cachedApiKey !== env.geminiApiKey) {
    cachedClient = new GoogleGenAI({ apiKey: env.geminiApiKey });
    cachedApiKey = env.geminiApiKey;
  }
  return cachedClient;
};

/* Response schemas for structured Gemini JSON output */

const summarizeResponseSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    overview: { type: Type.STRING },
    mainConcepts: { type: Type.ARRAY, items: { type: Type.STRING } },
    keyPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
    definitions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          definition: { type: Type.STRING },
        },
        required: ['term', 'definition'],
      },
    },
    keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
    revisionTakeaway: { type: Type.STRING },
  },
  required: [
    'title',
    'overview',
    'mainConcepts',
    'keyPoints',
    'definitions',
    'keywords',
    'revisionTakeaway',
  ],
};

const quizResponseSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    difficulty: { type: Type.STRING, enum: ['Easy', 'Medium', 'Hard'] },
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          question: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING } },
          correctOptionIndex: { type: Type.INTEGER },
          explanation: { type: Type.STRING },
        },
        required: ['id', 'question', 'options', 'correctOptionIndex', 'explanation'],
      },
    },
  },
  required: ['title', 'difficulty', 'questions'],
};

const improveAnswerResponseSchema = {
  type: Type.OBJECT,
  properties: {
    improvedAnswer: { type: Type.STRING },
    mainImprovements: { type: Type.ARRAY, items: { type: Type.STRING } },
    suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
    factualNotes: { type: Type.STRING },
  },
  required: ['improvedAnswer', 'mainImprovements', 'suggestions', 'factualNotes'],
};

const explainResponseSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    simpleDefinition: { type: Type.STRING },
    detailedExplanation: { type: Type.STRING },
    stepByStepBreakdown: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          step: { type: Type.STRING },
          detail: { type: Type.STRING },
        },
        required: ['step', 'detail'],
      },
    },
    realWorldExample: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        description: { type: Type.STRING },
      },
      required: ['title', 'description'],
    },
    importantTerminology: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          meaning: { type: Type.STRING },
        },
        required: ['term', 'meaning'],
      },
    },
    commonMisconceptions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          misconception: { type: Type.STRING },
          correction: { type: Type.STRING },
        },
        required: ['misconception', 'correction'],
      },
    },
    keyTakeaways: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: [
    'title',
    'simpleDefinition',
    'detailedExplanation',
    'stepByStepBreakdown',
    'realWorldExample',
    'importantTerminology',
    'commonMisconceptions',
    'keyTakeaways',
  ],
};

const mapGeminiError = (error) => {
  if (error instanceof AppError) return error;

  const status = error?.status || error?.statusCode;
  const rawMessage = String(error?.message || '').toLowerCase();

  if (
    status === 401 ||
    status === 403 ||
    rawMessage.includes('api_key_invalid') ||
    rawMessage.includes('api key not valid') ||
    rawMessage.includes('invalid api key') ||
    rawMessage.includes('permission_denied')
  ) {
    return new AppError(
      502,
      'AI_AUTH_FAILED',
      'The configured Gemini API key was rejected. Please verify GEMINI_API_KEY in backend/.env.'
    );
  }

  if (
    status === 429 ||
    rawMessage.includes('resource_exhausted') ||
    rawMessage.includes('quota') ||
    rawMessage.includes('rate limit')
  ) {
    return new AppError(
      429,
      'AI_RATE_LIMITED',
      'Gemini API rate limit or quota has been reached. Please wait a moment and try again.'
    );
  }

  if (
    status === 404 ||
    rawMessage.includes('model not found') ||
    rawMessage.includes('is not found for api version')
  ) {
    return new AppError(
      502,
      'AI_MODEL_NOT_FOUND',
      `The configured model "${env.geminiModel}" was not found or is unsupported. Check GEMINI_MODEL in backend/.env.`
    );
  }

  if (
    status === 503 ||
    rawMessage.includes('unavailable') ||
    rawMessage.includes('high demand') ||
    rawMessage.includes('overloaded')
  ) {
    return new AppError(
      503,
      'AI_OVERLOADED',
      'The Gemini model is temporarily experiencing high demand. Please wait a moment and try again.'
    );
  }

  if (
    rawMessage.includes('fetch failed') ||
    rawMessage.includes('enotfound') ||
    rawMessage.includes('econnrefused') ||
    rawMessage.includes('etimedout') ||
    rawMessage.includes('network')
  ) {
    return new AppError(
      503,
      'AI_NETWORK_ERROR',
      'Unable to reach the Gemini API right now. Please check your network connection and try again.'
    );
  }

  return new AppError(
    502,
    'AI_REQUEST_FAILED',
    'Unable to generate an AI response right now. Please try again.'
  );
};

const stripCodeFences = (text) =>
  text
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

const generateStructuredJson = async ({
  systemInstruction,
  prompt,
  responseSchema,
  outputValidator,
  temperature = 0.4,
}) => {
  const ai = getGeminiClient();

  let response;
  try {
    response = await ai.models.generateContent({
      model: env.geminiModel,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema,
        temperature,
      },
    });
  } catch (error) {
    console.error('[Gemini API error]', error?.status || '', error?.message || error);
    throw mapGeminiError(error);
  }

  const rawText = typeof response?.text === 'string' ? response.text.trim() : '';
  if (!rawText) {
    throw new AppError(
      502,
      'AI_EMPTY_RESPONSE',
      'The AI returned an empty response. Please try again with clearer or shorter input.'
    );
  }

  let parsedJson;
  try {
    parsedJson = JSON.parse(stripCodeFences(rawText));
  } catch {
    console.error('[Gemini JSON parse error] Unable to parse response payload.');
    throw new AppError(
      502,
      'AI_INVALID_RESPONSE',
      'The AI response could not be formatted properly. Please try generating again.'
    );
  }

  const validated = outputValidator.safeParse(parsedJson);
  if (!validated.success) {
    console.error('[Gemini schema validation error]', validated.error.flatten());
    throw new AppError(
      502,
      'AI_INVALID_RESPONSE',
      'The AI response was missing expected fields. Please try generating again.'
    );
  }

  return validated.data;
};

export const summarizeNotes = async ({ notes }) => {
  return generateStructuredJson({
    systemInstruction: SUMMARIZE_SYSTEM_INSTRUCTION,
    prompt: buildSummarizePrompt(notes),
    responseSchema: summarizeResponseSchema,
    outputValidator: summarizeOutputSchema,
    temperature: 0.3,
  });
};

export const generateQuiz = async ({ notes, questionCount, difficulty }) => {
  const data = await generateStructuredJson({
    systemInstruction: QUIZ_SYSTEM_INSTRUCTION,
    prompt: buildQuizPrompt({ notes, questionCount, difficulty }),
    responseSchema: quizResponseSchema,
    outputValidator: quizOutputSchema,
    temperature: 0.4,
  });

  // Normalize IDs and enforce expected quiz integrity
  const questions = data.questions.slice(0, questionCount).map((q, index) => ({
    id: `q${index + 1}`,
    question: q.question.trim(),
    options: q.options.map((opt) => opt.trim()),
    correctOptionIndex: q.correctOptionIndex,
    explanation: q.explanation.trim(),
  }));

  if (questions.length < questionCount) {
    throw new AppError(
      502,
      'AI_INVALID_RESPONSE',
      `Expected ${questionCount} quiz questions, but only ${questions.length} were generated. Please try again or provide more detailed notes.`
    );
  }

  return {
    title: data.title.trim(),
    difficulty,
    totalQuestions: questions.length,
    questions,
  };
};

export const improveAnswer = async ({ question, answer, targetLength }) => {
  return generateStructuredJson({
    systemInstruction: IMPROVE_ANSWER_SYSTEM_INSTRUCTION,
    prompt: buildImproveAnswerPrompt({ question, answer, targetLength }),
    responseSchema: improveAnswerResponseSchema,
    outputValidator: improveAnswerOutputSchema,
    temperature: 0.3,
  });
};

export const explainConcept = async ({ topic, subject, level }) => {
  return generateStructuredJson({
    systemInstruction: EXPLAIN_SYSTEM_INSTRUCTION,
    prompt: buildExplainPrompt({ topic, subject, level }),
    responseSchema: explainResponseSchema,
    outputValidator: explainOutputSchema,
    temperature: 0.45,
  });
};
