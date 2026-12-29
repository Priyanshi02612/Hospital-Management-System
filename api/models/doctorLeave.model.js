const mongoose = require('mongoose');

const DoctorLeaveSchema = new mongoose.Schema(
  {
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    dateKey: {
      type: String, // YYYY-MM-DD
      required: true,
      index: true,
    },
    reason: { type: String, default: 'Doctor unavailable' },
    isFullDay: { type: Boolean, default: true },
    blockedSlots: { type: [String], default: [] },
  },
  { timestamps: true }
);

DoctorLeaveSchema.index({ doctorId: 1, dateKey: 1 }, { unique: true });

module.exports = mongoose.model('DoctorLeave', DoctorLeaveSchema);
