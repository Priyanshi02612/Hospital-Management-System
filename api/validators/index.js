const validator = require('validator');
const { AppError } = require('../utils/apiResponse');

const assertEmail = (email, fieldName = 'email') => {
  if (!email || !validator.isEmail(String(email))) {
    throw new AppError(`Please provide a valid ${fieldName}.`, 400);
  }
};

const assertRequiredFields = (obj, fields) => {
  const missing = fields.filter((field) => {
    const val = obj?.[field];
    return val === undefined || val === null || String(val).trim() === '';
  });
  if (missing.length > 0) {
    throw new AppError(
      `Missing required fields: ${missing.join(', ')}`,
      400,
      { missing }
    );
  }
};

const assertValidDate = (value, fieldName = 'date') => {
  const parsed = new Date(value);
  if (!value || Number.isNaN(parsed.getTime())) {
    throw new AppError(`Invalid ${fieldName}.`, 400);
  }
  return parsed;
};

const assertPasswordStrength = (password) => {
  if (!password || String(password).length < 6) {
    throw new AppError('Password must be at least 6 characters long.', 400);
  }
};

const parsePagination = (query, defaultLimit = 9, maxLimit = 50) => {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(maxLimit, Math.max(1, parseInt(query.limit, 10) || defaultLimit));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

module.exports = {
  assertEmail,
  assertRequiredFields,
  assertValidDate,
  assertPasswordStrength,
  parsePagination,
};
