const crypto = require('crypto');
const AppointmentModel = require('../models/appointment.model');
const UserModel = require('../models/user.model');
const HospitalSettings = require('../models/hospitalSettings.model');
const { AppError } = require('../utils/apiResponse');
const { AvailabilityService, toDateKey, ACTIVE_APPOINTMENT_STATUSES } = require('./availability.service');
const NotificationService = require('./notification.service');

const generateBookingCode = () => {
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `ZC-${Date.now().toString().slice(-4)}-${rand}`;
};

class AppointmentService {
  async resolveDoctor(appointmentData) {
    if (appointmentData.doctorId || appointmentData.doctor?.id) {
      const docId = appointmentData.doctorId || appointmentData.doctor.id;
      const doctor = await UserModel.findOne({ _id: docId, role: 'doctor' });
      if (doctor) return doctor;
    }

    if (appointmentData.doctor?.firstname && appointmentData.doctor?.lastname) {
      const query = {
        firstname: appointmentData.doctor.firstname,
        lastname: appointmentData.doctor.lastname,
        role: 'doctor',
      };
      if (appointmentData.department) {
        query.doctorDepartment = appointmentData.department.toLowerCase();
      }
      const doctors = await UserModel.find(query);
      if (doctors.length === 1) return doctors[0];
      if (doctors.length > 1) {
        throw new AppError(
          'Multiple doctors match that name. Please select a specific doctor.',
          400
        );
      }
    }

    throw new AppError('Doctor not found!', 404);
  }

  async createAppointment({ appointmentData, patientId, actorUserId }) {
    const doctor = await this.resolveDoctor(appointmentData);

    if (doctor.isActive === false || doctor.isAvailable === false) {
      throw new AppError('Selected doctor is currently unavailable.', 400);
    }

    const patient = await UserModel.findById(patientId);
    if (!patient) {
      throw new AppError('Patient account not found.', 404);
    }

    const dateKey = toDateKey(appointmentData.appointmentDate);
    if (!dateKey) {
      throw new AppError('Valid appointment date is required.', 400);
    }

    if (
      appointmentData.department &&
      doctor.doctorDepartment &&
      appointmentData.department.toLowerCase().trim() !== doctor.doctorDepartment.toLowerCase().trim()
    ) {
      throw new AppError('Selected doctor does not belong to the chosen department.', 400);
    }

    const appointmentTime = (appointmentData.appointmentTime || '').trim();
    if (!appointmentTime) {
      throw new AppError('Please select an available appointment time slot.', 400);
    }

    const availability = await AvailabilityService.getDoctorAvailableSlots(doctor._id, dateKey);
    if (!availability.isAvailable) {
      throw new AppError(availability.reason || 'Doctor is unavailable on the selected date.', 400);
    }
    const matchingSlot = availability.slots.find((s) => s.time === appointmentTime);
    if (!matchingSlot || !matchingSlot.available) {
      throw new AppError(
        'Selected time slot is no longer available. Please pick another slot.',
        409
      );
    }

    // Prevent patient from booking two appointments at the same date & time
    const patientOverlap = await AppointmentModel.findOne({
      patientId,
      appointmentDateKey: dateKey,
      appointmentTime,
      status: { $in: ACTIVE_APPOINTMENT_STATUSES },
    });
    if (patientOverlap) {
      throw new AppError('You already have an appointment scheduled at this date and time.', 409);
    }

    const normalizedDepartment = (
      appointmentData.department ||
      doctor.doctorDepartment ||
      'general'
    )
      .toLowerCase()
      .trim();

    const appointmentDoc = await AppointmentModel.create({
      bookingCode: generateBookingCode(),
      firstname: appointmentData.firstname,
      lastname: appointmentData.lastname,
      email: appointmentData.email,
      phone: String(appointmentData.phone),
      nic: appointmentData.nic,
      dob: appointmentData.dob,
      gender: appointmentData.gender,
      appointmentDate: new Date(`${dateKey}T12:00:00.000Z`),
      appointmentDateKey: dateKey,
      appointmentTime,
      department: normalizedDepartment,
      doctor: {
        firstname: doctor.firstname,
        lastname: doctor.lastname,
        id: doctor._id.toString(),
      },
      hasVisited: Boolean(appointmentData.hasVisited),
      doctorId: doctor._id,
      patientId,
      address: appointmentData.address || '',
      reason: appointmentData.reason || '',
      notes: appointmentData.notes || '',
      consultation: Number(appointmentData.consultation) || doctor.fees || 500,
      status: 'pending',
      statusHistory: [
        {
          status: 'pending',
          changedAt: new Date(),
          changedBy: actorUserId || patientId,
          note: 'Appointment booked by patient',
        },
      ],
    });

    await NotificationService.createNotification({
      userId: patientId,
      title: 'Appointment Request Submitted',
      message: `Your appointment with Dr. ${doctor.firstname} ${doctor.lastname} on ${dateKey}${appointmentTime ? ` at ${appointmentTime}` : ''} has been submitted.`,
      type: 'appointment',
      link: `/dashboard/appointments/${appointmentDoc._id}`,
      metadata: { appointmentId: appointmentDoc._id },
    });

    return appointmentDoc;
  }

  async cancelAppointment({ appointmentId, actorUser, reason = 'Cancelled by patient' }) {
    const appointment = await AppointmentModel.findById(appointmentId);
    if (!appointment) {
      throw new AppError('Appointment not found', 404);
    }

    if (!actorUser.isAdmin && appointment.patientId.toString() !== actorUser.id) {
      throw new AppError('You are not authorized to cancel this appointment.', 403);
    }

    if (['cancelled', 'completed', 'rejected'].includes(appointment.status)) {
      throw new AppError(`Cannot cancel an appointment that is already ${appointment.status}.`, 400);
    }

    // Enforce cancellation policy hours for non-admin patients if date/time is in the near past
    if (!actorUser.isAdmin && appointment.appointmentDateKey) {
      const settings = await HospitalSettings.findOne({ key: 'default' });
      const policyHours = settings?.cancellationPolicyHours ?? 4;
      const apptTimeStr = appointment.appointmentTime || '09:00 AM';
      const apptDateTime = new Date(`${appointment.appointmentDateKey} ${apptTimeStr}`);
      if (!Number.isNaN(apptDateTime.getTime())) {
        const diffHours = (apptDateTime.getTime() - Date.now()) / (1000 * 60 * 60);
        if (diffHours < -1) {
          throw new AppError('Past appointments cannot be cancelled.', 400);
        }
        if (diffHours >= 0 && diffHours < policyHours && appointment.status === 'confirmed') {
          throw new AppError(
            `Confirmed appointments can only be cancelled at least ${policyHours} hours before the scheduled time.`,
            400
          );
        }
      }
    }

    appointment.status = 'cancelled';
    appointment.cancelledAt = new Date();
    appointment.cancelReason = reason;
    appointment.statusHistory.push({
      status: 'cancelled',
      changedAt: new Date(),
      changedBy: actorUser.id,
      note: reason,
    });

    await appointment.save();

    await NotificationService.createNotification({
      userId: appointment.patientId,
      title: 'Appointment Cancelled',
      message: `Your appointment with Dr. ${appointment.doctor.firstname} ${appointment.doctor.lastname} on ${appointment.appointmentDateKey || ''} has been cancelled.`,
      type: 'appointment',
      link: `/dashboard/appointments/${appointment._id}`,
      metadata: { appointmentId: appointment._id },
    });

    return appointment;
  }

  async rescheduleAppointment({ appointmentId, actorUser, newDate, newTime, reason = '' }) {
    const appointment = await AppointmentModel.findById(appointmentId);
    if (!appointment) {
      throw new AppError('Appointment not found', 404);
    }

    if (!actorUser.isAdmin && appointment.patientId.toString() !== actorUser.id) {
      throw new AppError('You are not authorized to reschedule this appointment.', 403);
    }

    if (['cancelled', 'completed', 'rejected'].includes(appointment.status)) {
      throw new AppError(`Cannot reschedule an appointment that is ${appointment.status}.`, 400);
    }

    const dateKey = toDateKey(newDate);
    if (!dateKey) {
      throw new AppError('Valid new appointment date is required.', 400);
    }

    const trimmedTime = (newTime || '').trim();
    if (!trimmedTime) {
      throw new AppError('Please select an available time slot.', 400);
    }

    const availability = await AvailabilityService.getDoctorAvailableSlots(
      appointment.doctorId,
      dateKey,
      appointment._id
    );

    if (!availability.isAvailable) {
      throw new AppError(availability.reason || 'Doctor is unavailable on the selected date.', 400);
    }

    const slot = availability.slots.find((s) => s.time === trimmedTime);
    if (!slot || !slot.available) {
      throw new AppError('Selected time slot is unavailable. Please choose another slot.', 409);
    }

    appointment.rescheduledFrom = {
      date: appointment.appointmentDate,
      time: appointment.appointmentTime,
    };
    appointment.appointmentDate = new Date(`${dateKey}T12:00:00.000Z`);
    appointment.appointmentDateKey = dateKey;
    appointment.appointmentTime = trimmedTime;
    appointment.status = 'rescheduled';
    appointment.statusHistory.push({
      status: 'rescheduled',
      changedAt: new Date(),
      changedBy: actorUser.id,
      note: reason || `Rescheduled to ${dateKey} at ${trimmedTime}`,
    });

    await appointment.save();

    await NotificationService.createNotification({
      userId: appointment.patientId,
      title: 'Appointment Rescheduled',
      message: `Your appointment with Dr. ${appointment.doctor.firstname} ${appointment.doctor.lastname} has been moved to ${dateKey} at ${trimmedTime}.`,
      type: 'appointment',
      link: `/dashboard/appointments/${appointment._id}`,
      metadata: { appointmentId: appointment._id },
    });

    return appointment;
  }
}

module.exports = new AppointmentService();
