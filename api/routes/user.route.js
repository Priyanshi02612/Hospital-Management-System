const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

router.get('/doctors/', userController.getAllDoctors);
router.get('/:id', userController.getUserDetails);
router.post('/admin/',  userController.addAdmin);
router.post('/doctor/', userController.addNewDoctor);
router.post('/doctors',userController.getDoctorsByDepartment)
router.put('/patient/:id', userController.updateUser);
router.put('/passwords', userController.updatePassword);

module.exports = router;
