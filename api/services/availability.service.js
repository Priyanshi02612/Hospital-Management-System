const DoctorSchedule = require('../models/doctorSchedule.model');
const DoctorLeave = require('../models/doctorLeave.model');
const Appointment = require('../models/appointment.model');
const UserModel = require('../models/user.model');
const { AppError } = require('../utils/apiResponse');

const DEFAULT_SCHEDULE = {
  workingDays: [1, 2, 3, 4, 5, 6], // Mon-Sat
  startTime: '09:00',
  endTime: '17:00',
  breakStart: '13:00',
  breakEnd: '14:00',
  slotDurationMinutes: 30,
};

const ACTIVE_APPOINTMENT_STATUSES = ['pending', 'accepted', 'confirmed', 'rescheduled'];

/**
 * Formats a Date or ISO/YYYY-MM-DD string into a normalized YYYY-MM-DD key.
 */
const toDateKey = (dateInput) => {
  if (typeof dateInput === 'string') {
    const trimmed = dateInput.trim();
    const isoPrefix = trimmed.match(/^(\d{4}-\d{2}-\d{2})(?:T|$)/);
    if (isoPrefix) {
      return isoPrefix[1];
    }
  }
  const d = new Date(dateInput);
  if (Number.isNaN(d.getTime())) return null;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const parseHHMM = (str) => {
  const [h, m] = String(str).split(':').map(Number);
  return h * 60 + m;
};

const formatSlotLabel = (minutesFromMidnight) => {
  const h24 = Math.floor(minutesFromMidnight / 60);
  const m = minutesFromMidnight % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${period}`;
};

const generateSlotsFromSchedule = (schedule) => {
  const start = parseHHMM(schedule.startTime || DEFAULT_SCHEDULE.startTime);
  const end = parseHHMM(schedule.endTime || DEFAULT_SCHEDULE.endTime);
  const breakStart = schedule.breakStart ? parseHHMM(schedule.breakStart) : null;
  const breakEnd = schedule.breakEnd ? parseHHMM(schedule.breakEnd) : null;
  const step = schedule.slotDurationMinutes || DEFAULT_SCHEDULE.slotDurationMinutes;

  const slots = [];
  for (let mins = start; mins + step <= end; mins += step) {
    if (breakStart !== null && breakEnd !== null && mins >= breakStart && mins < breakEnd) {
      continue;
    }
    const label = formatSlotLabel(mins);
    slots.push({ time: label, minutes: mins });
  }
  return slots;
};

class AvailabilityService {
  async getDoctorAvailableSlots(doctorId, dateInput, excludeAppointmentId = null) {
    const doctor = await UserModel.findOne({ _id: doctorId, role: 'doctor' }).select(
      '_id firstname lastname doctorDepartment isActive isAvailable'
    );
    if (!doctor || doctor.isActive === false) {
      throw new AppError('Doctor not found or inactive.', 404);
    }

    const dateKey = toDateKey(dateInput);
    if (!dateKey) {
      throw new AppError('Invalid appointment date.', 400);
    }

    const todayKey = toDateKey(new Date());
    if (dateKey < todayKey) {
      return {
        doctorId,
        dateKey,
        isAvailable: false,
        reason: 'Cannot book appointments in the past.',
        slots: [],
      };
    }

    if (doctor.isAvailable === false) {
      return {
        doctorId,
        dateKey,
        isAvailable: false,
        reason: 'Doctor is currently unavailable for appointments.',
        slots: [],
      };
    }

    const [year, month, day] = dateKey.split('-').map(Number);
    const localDate = new Date(year, month - 1, day);
    const dayOfWeek = localDate.getDay();

    const customSchedule = await DoctorSchedule.findOne({ doctorId });
    const schedule = customSchedule && customSchedule.isActive !== false ? customSchedule : DEFAULT_SCHEDULE;

    if (!schedule.workingDays.includes(dayOfWeek)) {
      return {
        doctorId,
        dateKey,
        isAvailable: false,
        reason: 'Doctor does not consult on this day of the week.',
        slots: [],
      };
    }

    const leave = await DoctorLeave.findOne({ doctorId, dateKey });
    if (leave && leave.isFullDay) {
      return {
        doctorId,
        dateKey,
        isAvailable: false,
        reason: leave.reason || 'Doctor is on leave on this date.',
        slots: [],
      };
    }

    const appointmentQuery = {
      doctorId,
      appointmentDateKey: dateKey,
      status: { $in: ACTIVE_APPOINTMENT_STATUSES },
    };
    if (excludeAppointmentId) {
      appointmentQuery._id = { $ne: excludeAppointmentId };
    }

    const existingAppointments = await Appointment.find(appointmentQuery).select('appointmentTime');
    const bookedSet = new Set(
      existingAppointments.map((a) => (a.appointmentTime || '').trim()).filter(Boolean)
    );
    const blockedSet = new Set((leave?.blockedSlots || []).map((s) => s.trim()));

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const rawSlots = generateSlotsFromSchedule(schedule);
    const slots = rawSlots.map((slot) => {
      const isPastToday = dateKey === todayKey && slot.minutes <= currentMinutes + 15;
      const isBooked = bookedSet.has(slot.time);
      const isBlocked = blockedSet.has(slot.time);
      const available = !isPastToday && !isBooked && !isBlocked;

      let status = 'available';
      if (isBooked) status = 'booked';
      else if (isBlocked) status = 'blocked';
      else if (isPastToday) status = 'past';

      return {
        time: slot.time,
        label: slot.time,
        available,
        status,
      };
    });

    const hasOpenSlot = slots.some((s) => s.available);

    return {
      doctorId,
      dateKey,
      isAvailable: hasOpenSlot,
      reason: hasOpenSlot ? '' : 'All consultation slots are booked for this date.',
      workingHours: {
        startTime: schedule.startTime,
        endTime: schedule.endTime,
        slotDurationMinutes: schedule.slotDurationMinutes,
      },
      slots,
    };
  }
}

module.exports = {
  AvailabilityService: new AvailabilityService(),
  toDateKey,
  ACTIVE_APPOINTMENT_STATUSES,
  DEFAULT_SCHEDULE,
};
