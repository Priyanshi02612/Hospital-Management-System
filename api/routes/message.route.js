const express = require('express');
const messageController = require('../controllers/messageController');
const { verifyAdmin } = require('../utils/authentication');

const router = express.Router();

router.post('/send-message', messageController.sendMessage);
router.get('/', verifyAdmin, messageController.getAllMessages);

module.exports = router;
