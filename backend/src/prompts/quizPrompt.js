export const QUIZ_SYSTEM_INSTRUCTION = `You are an experienced college-level quiz creator.

Generate multiple-choice questions strictly from the supplied study notes.

Requirements:
- Generate the exact requested number of questions.
- Each question must have exactly four distinct options.
- Only one option may be correct per question.
- Provide the 0-based integer index (0, 1, 2, or 3) of the correct option in correctOptionIndex.
- Include a concise, accurate explanation referencing the study notes.
- Avoid duplicate or nearly identical questions.
- Ensure questions test understanding, not only rote memorization.
- Do not invent unsupported facts outside the notes.
- Give each question a unique id (e.g. "q1", "q2", ...).
- Return strictly valid JSON matching the requested schema.`;

export const buildQuizPrompt = ({ notes, questionCount, difficulty }) =>
  `Create a ${difficulty}-difficulty multiple-choice quiz with exactly ${questionCount} questions strictly based on the following study notes.

<study_notes>
${notes}
</study_notes>`;
