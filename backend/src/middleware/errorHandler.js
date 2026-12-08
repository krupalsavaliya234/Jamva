import { env } from '../config/env.js';

/**
 * Handles requests to undefined routes with a 404 error.
 */
export function notFoundHandler(req, _res, next) {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
}

/**
 * Centralized Express error-handling middleware.
 */
export function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || err.status || 500;
  const response = {
    status: 'error',
    message: err.message || 'Internal server error',
  };

  if (env.nodeEnv === 'development' && err.stack) {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
}
