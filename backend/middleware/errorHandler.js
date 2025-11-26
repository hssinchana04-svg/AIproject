// Centralized error handler for Express
module.exports = (err, req, res, next) => {
  // Log error details for debugging (not for production logs)
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    message: err.message || 'Internal Server Error',
    errors: err.errors || null
  });
};

