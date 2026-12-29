const config = require('../config');

const notFoundHandler = (req, res) => {
  return res.status(404).json({
    success: false,
    error: `Route not found: ${req.method} ${req.originalUrl}`,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  if (err.name === 'ValidationError') {
    statusCode = 400;
    const messages = Object.values(err.errors || {}).map((e) => e.message);
    message = messages.join(', ') || 'Validation error';
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid identifier for ${err.path}`;
  } else if (err.code === 11000) {
    statusCode = 409;
    if (err.keyPattern && err.keyPattern.appointmentTime) {
      message = 'This time slot has just been booked. Please choose another available slot.';
    } else if (err.keyPattern && err.keyPattern.email) {
      message = 'An account or subscription with this email already exists.';
    } else {
      message = 'Duplicate record conflict.';
    }
  }

  if (config.env !== 'test') {
    console.error(`[API Error] ${statusCode} - ${message}`);
  }

  return res.status(statusCode).json({
    success: false,
    error: message,
    message,
    ...(err.details ? { details: err.details } : {}),
  });
};

module.exports = {
  notFoundHandler,
  errorHandler,
};
