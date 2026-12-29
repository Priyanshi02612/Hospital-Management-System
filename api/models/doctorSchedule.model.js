const mongoose = require('mongoose');

const DoctorScheduleSchema = new mongoose.Schema(
  {
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    // 0 = Sunday, 1 = Monday ... 6 = Saturday
    workingDays: {
      type: [Number],
      default: [1, 2, 3, 4, 5, 6],
    },
    startTime: { type: String, default: '09:00' }, // 24h HH:mm
    endTime: { type: String, default: '17:00' },
    breakStart: { type: String, default: '13:00' },
    breakEnd: { type: String, default: '14:00' },
    slotDurationMinutes: { type: Number, default: 30, min: 10, max: 120 },
    maxAppointmentsPerSlot: { type: Number, default: 1 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DoctorSchedule', DoctorScheduleSchema);
