const AppointmentModel = require('../models/appointment.model');
const PackageBooking = require('../models/packageBooking.model');
const NotificationModel = require('../models/notification.model');
const MedicalRecord = require('../models/medicalRecord.model');
const Service = require('../models/service.model');

class PatientDashboardController {
  getOverview = async (req, res, next) => {
    try {
      const patientId = req.user.id;
      const now = new Date();
      now.setHours(0, 0, 0, 0);

      const [appointments, packageBookings, notifications, recommendedServices] = await Promise.all([
        AppointmentModel.find({ patientId }).sort({ appointmentDate: -1, createdAt: -1 }),
        PackageBooking.find({ patientId }).sort({ createdAt: -1 }).limit(5),
        NotificationModel.find({ userId: patientId }).sort({ createdAt: -1 }).limit(6),
        Service.find({ isActive: true }).sort({ displayOrder: 1 }).limit(4),
      ]);

      const upcomingAppointments = appointments
        .filter(
          (a) =>
            ['pending', 'accepted', 'confirmed', 'rescheduled'].includes(a.status) &&
            (!a.appointmentDate || new Date(a.appointmentDate) >= now)
        )
        .sort((a, b) => new Date(a.appointmentDate) - new Date(b.appointmentDate));

      const counts = {
        total: appointments.length,
        upcoming: upcomingAppointments.length,
        completed: appointments.filter((a) => a.status === 'completed' || a.status === 'accepted').length,
        pending: appointments.filter((a) => a.status === 'pending').length,
        cancelled: appointments.filter((a) => a.status === 'cancelled' || a.status === 'rejected').length,
        packageBookings: packageBookings.length,
        unreadNotifications: notifications.filter((n) => !n.isRead).length,
      };

      const nextAppointment = upcomingAppointments[0] || null;
      const recentActivity = appointments.slice(0, 5).map((a) => ({
        id: a._id,
        type: 'appointment',
        title: `Dr. ${a.doctor?.firstname || ''} ${a.doctor?.lastname || ''}`.trim(),
        subtitle: a.department,
        date: a.appointmentDate || a.createdAt,
        time: a.appointmentTime || '',
        status: a.status,
      }));

      return res.status(200).json({
        success: true,
        data: {
          counts,
          nextAppointment,
          upcomingAppointments: upcomingAppointments.slice(0, 5),
          recentActivity,
          notifications,
          recommendedServices,
        },
      });
    } catch (error) {
      return next(error);
    }
  };

  getNotifications = async (req, res, next) => {
    try {
      const notifications = await NotificationModel.find({ userId: req.user.id })
        .sort({ createdAt: -1 })
        .limit(50);
      return res.status(200).json({ success: true, data: notifications });
    } catch (error) {
      return next(error);
    }
  };

  markNotificationRead = async (req, res, next) => {
    try {
      const notification = await NotificationModel.findOneAndUpdate(
        { _id: req.params.id, userId: req.user.id },
        { isRead: true },
        { new: true }
      );
      if (!notification) {
        return res.status(404).json({ success: false, error: 'Notification not found.' });
      }
      return res.status(200).json({ success: true, data: notification });
    } catch (error) {
      return next(error);
    }
  };

  markAllNotificationsRead = async (req, res, next) => {
    try {
      await NotificationModel.updateMany({ userId: req.user.id, isRead: false }, { isRead: true });
      return res.status(200).json({ success: true, message: 'All notifications marked as read.' });
    } catch (error) {
      return next(error);
    }
  };

  getMedicalRecords = async (req, res, next) => {
    try {
      const records = await MedicalRecord.find({ patientId: req.user.id }).sort({ visitDate: -1 });
      return res.status(200).json({ success: true, data: records });
    } catch (error) {
      return next(error);
    }
  };
}

module.exports = new PatientDashboardController();
