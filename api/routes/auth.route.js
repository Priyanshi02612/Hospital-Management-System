const express = require('express');
const { verifyAdmin, verifyUser } = require('../utils/authentication');
const authController = require('../controllers/authController');

const router = express.Router();

router.post('/patient/register', authController.patientRegister);
router.post('/login', authController.login);
router.post('/admin/new', verifyAdmin, authController.addAdmin);
router.get('/admin/me/logout', verifyAdmin, authController.logout);
router.get('/patient/me/logout', verifyUser, authController.logout);

// router.get('/checkauthentication', verifyToken, (req, res, next) => {
//   res.send('Hello user!');
// });

// router.get('/checkuser/:id', verifyUser, (req, res, next) => {
//   res.send('Hello user, You are logged in and you can delete your account!');
// });

// router.get('/checkadmin/:id', verifyAdmin, (req, res, next) => {
//   res.send('Hello admin, You are logged in and you can delete all accounts!');
// });

module.exports = router;
