const AppointmentModel = require('../models/appointment.model');
const AppointmentService = require('../services/appointment.service');
const NotificationService = require('../services/notification.service');
const { assertEmail, assertRequiredFields, assertValidDate, parsePagination } = require('../validators');

class AppointmentController {
  postAppointment = async (req, res, next) => {
    try {
      const appointmentData = req.body.data || req.body;
      const patientId = req.user?.id || req.body.userId;

      assertRequiredFields(appointmentData, [
        'firstname',
        'lastname',
        'email',
        'phone',
        'gender',
        'dob',
        'nic',
        'department',
        'appointmentDate',
        'appointmentTime',
      ]);
      assertEmail(appointmentData.email);
      assertValidDate(appointmentData.dob, 'date of birth');
      assertValidDate(appointmentData.appointmentDate, 'appointment date');

      if (!patientId) {
        return res.status(401).json({
          success: false,
          error: 'Authentication is required to book an appointment.',
        });
      }

      const appointment = await AppointmentService.createAppointment({
        appointmentData,
        patientId,
        actorUserId: req.user?.id || patientId,
      });

      return res.status(201).json({
        success: true,
        message: 'Appointment booked successfully!',
        data: appointment,
      });
    } catch (error) {
      return next(error);
    }
  };

  getAllAppointment = async (req, res, next) => {
    try {
      const { status, page, limit } = req.query;
      const filter = {};
      if (status && status !== 'all') {
        filter.status = status;
      }

      if (!page && !limit) {
        const appointments = await AppointmentModel.find(filter).sort({ createdAt: -1 });
        return res.status(200).json({
          success: true,
          message: 'All appointments',
          data: appointments,
        });
      }

      const pagination = parsePagination(req.query, 20, 100);
      const [appointments, total] = await Promise.all([
        AppointmentModel.find(filter)
          .sort({ createdAt: -1 })
          .skip(pagination.skip)
          .limit(pagination.limit),
        AppointmentModel.countDocuments(filter),
      ]);

      return res.status(200).json({
        success: true,
        message: 'All appointments',
        data: appointments,
        meta: {
          total,
          page: pagination.page,
          limit: pagination.limit,
          totalPages: Math.max(1, Math.ceil(total / pagination.limit)),
        },
      });
    } catch (error) {
      return next(error);
    }
  };

  updateStatus = async (req, res, next) => {
    try {
      const appointmentId = req.params.id;
      const newStatus = String(req.body.status || '').toLowerCase();

      const appointment = await AppointmentModel.findById(appointmentId);
      if (!appointment) {
        return res.status(404).json({
          success: false,
          error: 'Appointment not found',
        });
      }

      appointment.status = newStatus;
      appointment.statusHistory.push({
        status: newStatus,
        changedAt: new Date(),
        changedBy: req.user?.id,
        note: req.body.note || `Status updated to ${newStatus}`,
      });
      await appointment.save();

      await NotificationService.createNotification({
        userId: appointment.patientId,
        title: 'Appointment Status Updated',
        message: `Your appointment with Dr. ${appointment.doctor.firstname} ${appointment.doctor.lastname} is now ${newStatus}.`,
        type: 'appointment',
        link: `/dashboard/appointments/${appointment._id}`,
        metadata: { appointmentId: appointment._id, status: newStatus },
      });

      return res.status(200).json({
        success: true,
        message: 'Appointment status updated successfully',
        data: appointment,
      });
    } catch (error) {
      return next(error);
    }
  };

  delete = async (req, res, next) => {
    try {
      const appointmentId = req.params.id;
      const appointment = await AppointmentModel.findById(appointmentId);
      if (!appointment) {
        return res.status(404).json({
          success: false,
          error: 'Appointment not found',
        });
      }

      await AppointmentModel.findByIdAndDelete(appointmentId);
      return res.status(200).json({
        success: true,
        message: 'Appointment deleted successfully',
      });
    } catch (error) {
      return next(error);
    }
  };

  updatePaymentStatus = async (req, res, next) => {
    try {
      const appointmentId = req.params.id;
      const paymentStatus = Boolean(req.body.isPaid);

      const existAppointment = await AppointmentModel.findById(appointmentId);
      if (!existAppointment) {
        return res.status(404).json({
          success: false,
          error: 'Appointment not found',
        });
      }

      if (req.user && !req.user.isAdmin && existAppointment.patientId.toString() !== req.user.id) {
        return res.status(403).json({
          success: false,
          error: 'Unauthorized to update this appointment payment.',
        });
      }

      const updates = { isPaid: paymentStatus };
      if (paymentStatus && existAppointment.status === 'pending') {
        updates.status = 'confirmed';
      }

      const appointment = await AppointmentModel.findByIdAndUpdate(appointmentId, updates, {
        new: true,
      });

      if (paymentStatus) {
        await NotificationService.createNotification({
          userId: appointment.patientId,
          title: 'Payment Confirmed',
          message: `Payment received for your consultation with Dr. ${appointment.doctor.firstname} ${appointment.doctor.lastname}.`,
          type: 'payment',
          link: `/dashboard/appointments/${appointment._id}`,
        });
      }

      return res.status(200).json({
        success: true,
        message: 'Payment status updated successfully',
        data: appointment,
      });
    } catch (error) {
      return next(error);
    }
  };

  updateAppointment = async (req, res, next) => {
    try {
      const appointmentId = req.params.id;
      const incoming = req.body;

      const existAppointment = await AppointmentModel.findById(appointmentId);
      if (!existAppointment) {
        return res.status(404).json({
          success: false,
          error: 'Appointment not found',
        });
      }

      if (req.user && !req.user.isAdmin && existAppointment.patientId.toString() !== req.user.id) {
        return res.status(403).json({
          success: false,
          error: 'Unauthorized to update this appointment.',
        });
      }

      const allowedFields = [
        'firstname',
        'lastname',
        'email',
        'phone',
        'nic',
        'dob',
        'gender',
        'hasVisited',
        'address',
        'reason',
        'notes',
      ];
      const updates = {};
      for (const field of allowedFields) {
        if (incoming[field] !== undefined) updates[field] = incoming[field];
      }

      const appointment = await AppointmentModel.findByIdAndUpdate(appointmentId, updates, {
        new: true,
        runValidators: true,
      });

      return res.status(200).json({
        success: true,
        message: 'Patient details updated successfully',
        data: appointment,
      });
    } catch (error) {
      return next(error);
    }
  };

  getAppointments = async (req, res, next) => {
    try {
      const patientId = req.params.id;
      if (req.user && !req.user.isAdmin && req.user.id !== patientId) {
        return res.status(403).json({
          success: false,
          error: 'Unauthorized access to another patient appointments.',
        });
      }

      const { status, page, limit } = req.query;
      const filter = { patientId };
      if (status && status !== 'all') {
        filter.status = status;
      }

      if (!page && !limit) {
        const appointments = await AppointmentModel.find(filter).sort({
          appointmentDate: -1,
          createdAt: -1,
        });
        return res.status(200).json({
          success: true,
          data: appointments,
        });
      }

      const pagination = parsePagination(req.query, 10, 50);
      const [appointments, total] = await Promise.all([
        AppointmentModel.find(filter)
          .sort({ appointmentDate: -1, createdAt: -1 })
          .skip(pagination.skip)
          .limit(pagination.limit),
        AppointmentModel.countDocuments(filter),
      ]);

      return res.status(200).json({
        success: true,
        data: appointments,
        meta: {
          total,
          page: pagination.page,
          limit: pagination.limit,
          totalPages: Math.max(1, Math.ceil(total / pagination.limit)),
        },
      });
    } catch (error) {
      return next(error);
    }
  };

  getAppointmentById = async (req, res, next) => {
    try {
      const appointment = await AppointmentModel.findById(req.params.id);
      if (!appointment) {
        return res.status(404).json({
          success: false,
          error: 'Appointment not found',
        });
      }

      if (!req.user.isAdmin && appointment.patientId.toString() !== req.user.id) {
        return res.status(403).json({
          success: false,
          error: 'Unauthorized access to this appointment.',
        });
      }

      return res.status(200).json({
        success: true,
        data: appointment,
      });
    } catch (error) {
      return next(error);
    }
  };

  cancelAppointment = async (req, res, next) => {
    try {
      const appointment = await AppointmentService.cancelAppointment({
        appointmentId: req.params.id,
        actorUser: req.user,
        reason: req.body.reason || 'Cancelled by patient',
      });
      return res.status(200).json({
        success: true,
        message: 'Appointment cancelled successfully.',
        data: appointment,
      });
    } catch (error) {
      return next(error);
    }
  };

  rescheduleAppointment = async (req, res, next) => {
    try {
      const { appointmentDate, appointmentTime, reason } = req.body;
      const appointment = await AppointmentService.rescheduleAppointment({
        appointmentId: req.params.id,
        actorUser: req.user,
        newDate: appointmentDate,
        newTime: appointmentTime,
        reason,
      });
      return res.status(200).json({
        success: true,
        message: 'Appointment rescheduled successfully.',
        data: appointment,
      });
    } catch (error) {
      return next(error);
    }
  };
}

module.exports = new AppointmentController();
