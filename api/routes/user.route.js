const express = require('express');
const userController = require('../controllers/userController');
const { verifyAdmin, verifyUser } = require('../utils/authentication');
const multer = require('multer');
const path = require('path');

const validFormats = ['.jpg', '.jpeg', '.png', '.webp'];

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads');
  },
  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    if (!validFormats.includes(extension)) {
      return cb(new Error('Invalid image format'));
    }
    cb(null, 'doc' + Date.now() + extension);
  },
});

const uploadStorage = multer({ storage: storage });

const router = express.Router();

router.get('/doctors/', userController.getAllDoctors);
router.post('/patient/:id', verifyUser, userController.getUserDetails);
router.post('/admin/:id', verifyAdmin, userController.getUserDetails);
router.post('/admin/', verifyAdmin, userController.addAdmin);
router.post(
  '/doctor/',
  uploadStorage.single('docAvtar'),
  userController.addNewDoctor
);
router.put('/patient/:id', verifyUser, userController.updateUser);

module.exports = router;
