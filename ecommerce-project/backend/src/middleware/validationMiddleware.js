// Simple placeholder validation helper or custom validator runner
const validationMiddleware = (schema) => {
  return (req, res, next) => {
    // If a custom validation scheme is passed, run it
    if (schema && typeof schema.validate === 'function') {
      const { error } = schema.validate(req.body);
      if (error) {
        return res.status(400).json({
          error: 'Validation failed',
          details: error.details.map(d => d.message)
        });
      }
    }
    next();
  };
};

module.exports = validationMiddleware;
