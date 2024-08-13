const express = require('express');
const appointmentController = require('../controllers/appointmentController');

const router = express.Router();

router.post('/', appointmentController.postAppointment);
router.get('/', appointmentController.getAllAppointment);
router.get('/patient/:id', appointmentController.getAppointments);
router.put('/:id', appointmentController.updateStatus);
router.delete('/:id', appointmentController.delete);
router.put('/patient/:id', appointmentController.updateAppointment);


module.exports = router;
