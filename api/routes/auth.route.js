const express = require('express');
const authController = require('../controllers/authController');
const { verifyToken } = require('../middleware/auth.middleware');
const { createRateLimiter } = require('../middleware/rateLimit.middleware');

const router = express.Router();

const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: 'Too many authentication attempts. Please try again in 15 minutes.',
});

const resetLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many password reset requests. Please try again later.',
});

router.post('/register', authLimiter, authController.patientRegister);
router.post('/login', authLimiter, authController.login);
router.post('/google-login', authLimiter, authController.googleLogin);
router.post('/forgot-password', resetLimiter, authController.forgotPassword);
router.post('/reset-password', resetLimiter, authController.resetPassword);
router.get('/me', verifyToken, authController.getMe);

module.exports = router;
