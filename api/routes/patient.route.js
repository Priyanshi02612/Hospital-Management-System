const express = require('express');
const patientDashboardController = require('../controllers/patientDashboardController');
const { verifyToken } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(verifyToken);

router.get('/overview', patientDashboardController.getOverview);
router.get('/notifications', patientDashboardController.getNotifications);
router.put('/notifications/read-all', patientDashboardController.markAllNotificationsRead);
router.put('/notifications/:id/read', patientDashboardController.markNotificationRead);
router.get('/medical-records', patientDashboardController.getMedicalRecords);

module.exports = router;
