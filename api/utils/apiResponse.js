class AppError extends Error {
  constructor(message, statusCode = 500, details = null) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = true;
  }
}

const sendSuccess = (res, statusCode, message, data = null, meta = null) => {
  const payload = {
    success: true,
    message,
  };
  if (data !== null && data !== undefined) {
    payload.data = data;
  }
  if (meta) {
    payload.meta = meta;
  }
  return res.status(statusCode).json(payload);
};

const sendError = (res, statusCode, message, details = null) => {
  const payload = {
    success: false,
    error: message,
    message,
  };
  if (details) {
    payload.details = details;
  }
  return res.status(statusCode).json(payload);
};

module.exports = {
  AppError,
  sendSuccess,
  sendError,
};
