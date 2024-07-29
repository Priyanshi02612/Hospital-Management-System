const express = require('express');
const userController = require('../controllers/userController');
const { verifyAdmin, verifyUser } = require('../utils/authentication');

const router = express.Router();

router.get('/doctors/', userController.getAllDoctors);
router.post('/patient/:id', verifyUser, userController.getUserDetails);
router.post('/admin/:id', verifyAdmin, userController.getUserDetails);
router.post('/admin/', verifyAdmin, userController.addAdmin);
router.post('/doctor/', verifyAdmin, userController.addNewDoctor);
router.put('/patient/:id', verifyUser, userController.updateUser);

module.exports = router;
