const express = require('express');
const userController = require('../controllers/userController');
const { verifyAdmin, verifyUser } = require('../utils/authentication');

const router = express.Router();

router.get('/doctors', userController.getAllDoctors);
router.get('/patient/:id', verifyUser, userController.getUserDetails);
router.get('/admin/:id', verifyAdmin, userController.getUserDetails);
router.post('/admin/addNew', verifyAdmin, userController.addAdmin);
router.post('/doctor/addNew', verifyAdmin, userController.addNewDoctor);

module.exports = router;
