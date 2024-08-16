const express = require('express');
const authController = require('../controllers/authController');

const router = express.Router();

router.post('/register', authController.patientRegister);
router.post('/login', authController.login);
router.post('/google-login', authController.googleLogin);
router.post('/forgot-password', authController.forgotPassword);

// router.get('/checkauthentication', verifyToken, (req, res, next) => {
//   res.send('Hello user!');
// });

module.exports = router;
