export const validateRequest = (schema) => (req, res, next) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    const fieldErrors = {};
    for (const issue of parsed.error.issues) {
      const path = issue.path.join('.') || 'request';
      if (!fieldErrors[path]) {
        fieldErrors[path] = issue.message;
      }
    }
    const firstMessage = parsed.error.issues[0]?.message || 'Invalid request data.';
    return res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: firstMessage,
        fields: fieldErrors,
      },
    });
  }

  req.validatedBody = parsed.data;
  return next();
};
