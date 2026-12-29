const jwt = require('jsonwebtoken');
const config = require('../config');
const UserModel = require('../models/user.model');

const extractToken = (req) => {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (authHeader && typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  if (req.cookies && req.cookies.token) {
    return req.cookies.token;
  }
  if (req.body && typeof req.body.token === 'string') {
    return req.body.token;
  }
  return null;
};

const verifyToken = async (req, res, next) => {
  try {
    const token = extractToken(req);
    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required. Please sign in.',
        message: 'Authentication required. Please sign in.',
      });
    }

    const decoded = jwt.verify(token, config.jwtSecret);
    const user = await UserModel.findById(decoded.id).select('-password -resetPasswordToken -resetPasswordExpires');
    if (!user || user.isActive === false) {
      return res.status(401).json({
        success: false,
        error: 'Account not found or inactive.',
        message: 'Account not found or inactive.',
      });
    }

    req.user = {
      id: user._id.toString(),
      role: user.role,
      email: user.email,
      isAdmin: user.role === 'mainadmin' || user.role === 'subadmin',
    };
    req.authUser = user;
    return next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired session token.',
      message: 'Invalid or expired session token.',
    });
  }
};

const optionalAuth = async (req, res, next) => {
  try {
    const token = extractToken(req);
    if (!token) return next();
    const decoded = jwt.verify(token, config.jwtSecret);
    const user = await UserModel.findById(decoded.id).select('_id role email isActive');
    if (user && user.isActive !== false) {
      req.user = {
        id: user._id.toString(),
        role: user.role,
        email: user.email,
        isAdmin: user.role === 'mainadmin' || user.role === 'subadmin',
      };
    }
  } catch (_) {
    // Ignore invalid optional token
  }
  return next();
};

const requireRole = (...allowedRoles) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required.',
      message: 'Authentication required.',
    });
  }
  if (!allowedRoles.includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      error: 'You do not have permission to perform this action.',
      message: 'You do not have permission to perform this action.',
    });
  }
  return next();
};

const requireSelfOrAdmin = (paramKey = 'id') => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required.',
      message: 'Authentication required.',
    });
  }
  const targetId = req.params[paramKey];
  if (req.user.id === targetId || req.user.isAdmin) {
    return next();
  }
  return res.status(403).json({
    success: false,
    error: 'Unauthorized access to another user record.',
    message: 'Unauthorized access to another user record.',
  });
};

module.exports = {
  extractToken,
  verifyToken,
  optionalAuth,
  requireRole,
  requireSelfOrAdmin,
};
