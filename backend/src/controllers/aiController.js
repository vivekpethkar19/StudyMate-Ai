import {
  summarizeNotes,
  generateQuiz,
  improveAnswer,
  explainConcept,
} from '../services/geminiService.js';

export const handleSummarize = async (req, res, next) => {
  try {
    const data = await summarizeNotes(req.validatedBody);
    return res.status(200).json({
      success: true,
      data,
      message: 'Summary generated successfully',
    });
  } catch (error) {
    return next(error);
  }
};

export const handleQuiz = async (req, res, next) => {
  try {
    const data = await generateQuiz(req.validatedBody);
    return res.status(200).json({
      success: true,
      data,
      message: 'Quiz generated successfully',
    });
  } catch (error) {
    return next(error);
  }
};

export const handleImproveAnswer = async (req, res, next) => {
  try {
    const data = await improveAnswer(req.validatedBody);
    return res.status(200).json({
      success: true,
      data,
      message: 'Answer improved successfully',
    });
  } catch (error) {
    return next(error);
  }
};

export const handleExplain = async (req, res, next) => {
  try {
    const data = await explainConcept(req.validatedBody);
    return res.status(200).json({
      success: true,
      data,
      message: 'Explanation generated successfully',
    });
  } catch (error) {
    return next(error);
  }
};
