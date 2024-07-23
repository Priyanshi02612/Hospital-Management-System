const express = require('express');
const appointmentController = require('../controllers/appointmentController');
const { verifyAdmin, verifyUser } = require('../utils/authentication');

const router = express.Router();

router.post('/post', verifyUser, appointmentController.postAppointment);
router.get('/getAll', verifyAdmin, appointmentController.getAllAppointment);
router.put('/update/:id', verifyAdmin, appointmentController.updateStatus);
router.delete('/delete/:id', verifyAdmin, appointmentController.delete);

module.exports = router;
