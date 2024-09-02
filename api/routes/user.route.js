const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

//doctor
router.get('/doctors/', userController.getAllDoctors);
router.post('/doctor/', userController.addNewDoctor);
router.post('/doctors',userController.getDoctorsByDepartment)

//admin
router.get('/:id', userController.getUserDetails);
router.post('/admin/',  userController.addAdmin);

//patient
router.put('/patient/:id', userController.updateUser);
router.put('/passwords', userController.updatePassword);
router.put('/user-photo/:id', userController.updateProfilePicture);

module.exports = router;
