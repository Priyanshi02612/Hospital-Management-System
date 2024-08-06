const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

router.get('/doctors/', userController.getAllDoctors);
router.get('/patient/:id', userController.getUserDetails);
router.get('/admin/:id',  userController.getUserDetails);
router.post('/admin/',  userController.addAdmin);
router.post('/doctor/', userController.addNewDoctor);
router.put('/patient/:id', userController.updateUser);
router.post('/doctors',userController.getDoctorsByDepartment)

module.exports = router;
