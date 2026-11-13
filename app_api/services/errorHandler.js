/**
 * Centralized error-handling middleware.
 * Logs the error and sends a consistent JSON response for API routes.
 * Falls through to the next handler for non-API routes.
 */
const errorHandler = (err, req, res, next) => {
  console.error(err.stack || err.message);

  // Only send JSON for API routes
  if (req.originalUrl.startsWith('/api')) {
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';

    return res.status(status).json({
      message,
      error: process.env.NODE_ENV === 'development' ? err : {}
    });
  }

  // Let the view-based error handler take over for non-API routes
  next(err);
};

module.exports = errorHandler;