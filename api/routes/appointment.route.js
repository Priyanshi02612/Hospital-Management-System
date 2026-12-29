const express = require('express');
const appointmentController = require('../controllers/appointmentController');
const {
  verifyToken,
  requireRole,
  requireSelfOrAdmin,
} = require('../middleware/auth.middleware');

const router = express.Router();

// Patient booking & management
router.post('/', verifyToken, appointmentController.postAppointment);
router.get('/patient/:id', verifyToken, requireSelfOrAdmin('id'), appointmentController.getAppointments);
router.put('/patient/:id', verifyToken, appointmentController.updateAppointment);
router.get('/detail/:id', verifyToken, appointmentController.getAppointmentById);
router.post('/:id/cancel', verifyToken, appointmentController.cancelAppointment);
router.post('/:id/reschedule', verifyToken, appointmentController.rescheduleAppointment);

// Admin appointment management
router.get('/', verifyToken, requireRole('mainadmin', 'subadmin', 'doctor'), appointmentController.getAllAppointment);
router.put('/:id', verifyToken, requireRole('mainadmin', 'subadmin', 'doctor'), appointmentController.updateStatus);
router.delete('/:id', verifyToken, requireRole('mainadmin', 'subadmin'), appointmentController.delete);

module.exports = router;
