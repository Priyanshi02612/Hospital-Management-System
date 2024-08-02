const express = require('express');
const appointmentController = require('../controllers/appointmentController');
const { verifyAdmin, verifyUser } = require('../utils/authentication');

const router = express.Router();

router.post('/', verifyUser, appointmentController.postAppointment);
router.post('/all', verifyAdmin, appointmentController.getAllAppointment);
router.put('/:id', verifyAdmin, appointmentController.updateStatus);
router.delete('/:id', verifyAdmin, appointmentController.delete);

module.exports = router;
