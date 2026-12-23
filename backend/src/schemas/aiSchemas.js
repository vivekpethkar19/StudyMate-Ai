import { z } from 'zod';
import { LIMITS } from '../config/env.js';

const trimmedString = (min, max, label) =>
  z
    .string({ required_error: `${label} is required.` })
    .transform((value) => value.trim())
    .refine((value) => value.length > 0, {
      message: `${label} cannot be empty or whitespace only.`,
    })
    .refine((value) => value.length >= min, {
      message: `${label} must be at least ${min} characters long.`,
    })
    .refine((value) => value.length <= max, {
      message: `${label} must not exceed ${max.toLocaleString()} characters.`,
    });

export const summarizeRequestSchema = z.object({
  notes: trimmedString(LIMITS.MIN_NOTES_LENGTH, LIMITS.MAX_NOTES_LENGTH, 'Study notes'),
});

export const quizRequestSchema = z.object({
  notes: trimmedString(LIMITS.MIN_NOTES_LENGTH, LIMITS.MAX_NOTES_LENGTH, 'Study notes'),
  questionCount: z.union([z.literal(5), z.literal(10), z.literal(15)], {
    errorMap: () => ({ message: 'Question count must be 5, 10, or 15.' }),
  }),
  difficulty: z.enum(['Easy', 'Medium', 'Hard'], {
    errorMap: () => ({ message: 'Difficulty must be Easy, Medium, or Hard.' }),
  }),
});

export const improveAnswerRequestSchema = z.object({
  question: trimmedString(LIMITS.MIN_QUESTION_LENGTH, LIMITS.MAX_QUESTION_LENGTH, 'Question'),
  answer: trimmedString(LIMITS.MIN_ANSWER_LENGTH, LIMITS.MAX_ANSWER_LENGTH, 'Your answer'),
  targetLength: z.enum(['Short', 'Medium', 'Detailed'], {
    errorMap: () => ({ message: 'Target length must be Short, Medium, or Detailed.' }),
  }),
});

export const explainRequestSchema = z.object({
  topic: trimmedString(LIMITS.MIN_TOPIC_LENGTH, LIMITS.MAX_TOPIC_LENGTH, 'Academic topic'),
  subject: z
    .string()
    .optional()
    .transform((value) => (value ? value.trim() : ''))
    .refine((value) => value.length <= LIMITS.MAX_SUBJECT_LENGTH, {
      message: `Subject must not exceed ${LIMITS.MAX_SUBJECT_LENGTH} characters.`,
    }),
  level: z.enum(['Beginner', 'Intermediate', 'Advanced'], {
    errorMap: () => ({ message: 'Level must be Beginner, Intermediate, or Advanced.' }),
  }),
});

/* Output validation schemas — guarantee AI responses match our UI contract */

export const summarizeOutputSchema = z.object({
  title: z.string().min(1),
  overview: z.string().min(1),
  mainConcepts: z.array(z.string().min(1)).min(1),
  keyPoints: z.array(z.string().min(1)).min(1),
  definitions: z.array(
    z.object({
      term: z.string().min(1),
      definition: z.string().min(1),
    })
  ),
  keywords: z.array(z.string().min(1)).min(1),
  revisionTakeaway: z.string().min(1),
});

export const quizOutputSchema = z.object({
  title: z.string().min(1),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']),
  questions: z
    .array(
      z.object({
        id: z.string().min(1),
        question: z.string().min(1),
        options: z.array(z.string().min(1)).length(4),
        correctOptionIndex: z.number().int().min(0).max(3),
        explanation: z.string().min(1),
      })
    )
    .min(1),
});

export const improveAnswerOutputSchema = z.object({
  improvedAnswer: z.string().min(1),
  mainImprovements: z.array(z.string().min(1)).min(1),
  suggestions: z.array(z.string().min(1)),
  factualNotes: z.string().optional().default(''),
});

export const explainOutputSchema = z.object({
  title: z.string().min(1),
  simpleDefinition: z.string().min(1),
  detailedExplanation: z.string().min(1),
  stepByStepBreakdown: z
    .array(
      z.object({
        step: z.string().min(1),
        detail: z.string().min(1),
      })
    )
    .min(1),
  realWorldExample: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
  importantTerminology: z.array(
    z.object({
      term: z.string().min(1),
      meaning: z.string().min(1),
    })
  ),
  commonMisconceptions: z.array(
    z.object({
      misconception: z.string().min(1),
      correction: z.string().min(1),
    })
  ),
  keyTakeaways: z.array(z.string().min(1)).length(5),
});
