const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(message, code = 'UNKNOWN_ERROR', status = 0, fields = null) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.fields = fields;
  }
}

async function request(endpoint, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new ApiError(
      'Unable to connect to the StudyMate AI backend server. Make sure the backend is running on port 5000.',
      'NETWORK_ERROR',
      0
    );
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    throw new ApiError(
      'Received an unexpected response from the server.',
      'INVALID_RESPONSE',
      response.status
    );
  }

  if (!response.ok || !payload?.success) {
    throw new ApiError(
      payload?.error?.message || 'Request failed. Please try again.',
      payload?.error?.code || 'REQUEST_FAILED',
      response.status,
      payload?.error?.fields || null
    );
  }

  return payload.data;
}

export const aiApi = {
  checkHealth: () => request('/health', { method: 'GET' }),

  summarizeNotes: (notes) =>
    request('/ai/summarize', {
      method: 'POST',
      body: JSON.stringify({ notes }),
    }),

  generateQuiz: ({ notes, questionCount, difficulty }) =>
    request('/ai/quiz', {
      method: 'POST',
      body: JSON.stringify({ notes, questionCount, difficulty }),
    }),

  improveAnswer: ({ question, answer, targetLength }) =>
    request('/ai/improve-answer', {
      method: 'POST',
      body: JSON.stringify({ question, answer, targetLength }),
    }),

  explainConcept: ({ topic, subject, level }) =>
    request('/ai/explain', {
      method: 'POST',
      body: JSON.stringify({ topic, subject, level }),
    }),
};
