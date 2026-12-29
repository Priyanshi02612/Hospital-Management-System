const express = require('express');
const userController = require('../controllers/userController');
const {
  verifyToken,
  optionalAuth,
  requireRole,
  requireSelfOrAdmin,
} = require('../middleware/auth.middleware');

const router = express.Router();

// Public doctor directory & availability
router.get('/doctors', optionalAuth, userController.getAllDoctors);
router.get('/doctors/:id', userController.getDoctorById);
router.get('/doctors/:id/availability', userController.getDoctorAvailability);

// Admin management
router.post('/doctor', verifyToken, requireRole('mainadmin', 'subadmin'), userController.addNewDoctor);
router.post('/admin', verifyToken, requireRole('mainadmin', 'subadmin'), userController.addAdmin);

// Patient profile & security
router.put('/patient/:id', verifyToken, requireSelfOrAdmin('id'), userController.updateUser);
router.put('/passwords', verifyToken, userController.updatePassword);
router.put('/user-photo/:id', verifyToken, requireSelfOrAdmin('id'), userController.updateProfilePicture);

// User details (doctor profile public; patient/admin requires auth)
router.get('/:id', optionalAuth, userController.getUserDetails);

module.exports = router;
