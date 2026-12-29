const express = require('express');
const messageController = require('../controllers/messageController');
const { verifyToken, requireRole } = require('../middleware/auth.middleware');
const { createRateLimiter } = require('../middleware/rateLimit.middleware');

const router = express.Router();

const contactLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: 'Too many contact submissions. Please try again later.',
});

router.post('/', contactLimiter, messageController.sendMessage);
router.get('/', verifyToken, requireRole('mainadmin', 'subadmin'), messageController.getAllMessages);

module.exports = router;
