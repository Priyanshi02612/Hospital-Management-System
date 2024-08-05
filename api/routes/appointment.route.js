const express = require('express');
const appointmentController = require('../controllers/appointmentController');

const router = express.Router();

router.post('/', appointmentController.postAppointment);
router.get('/', appointmentController.getAllAppointment);
router.put('/:id', appointmentController.updateStatus);
router.delete('/:id', appointmentController.delete);

module.exports = router;
