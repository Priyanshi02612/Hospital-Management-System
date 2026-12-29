const express = require('express');
const packageController = require('../controllers/packageController');
const { verifyToken } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', packageController.getPackages);
router.get('/bookings/my', verifyToken, packageController.getMyPackageBookings);
router.post('/bookings', verifyToken, packageController.bookPackage);
router.post('/bookings/:id/cancel', verifyToken, packageController.cancelPackageBooking);
router.get('/:slug', packageController.getPackageBySlug);

module.exports = router;
