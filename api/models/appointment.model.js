const mongoose = require('mongoose');

const StatusHistorySchema = new mongoose.Schema(
  {
    status: { type: String, required: true },
    changedAt: { type: Date, default: Date.now },
    changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    note: { type: String, default: '' },
  },
  { _id: false }
);

const AppointmentSchema = new mongoose.Schema(
  {
    bookingCode: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
    },
    firstname: {
      type: String,
      required: true,
      trim: true,
    },
    lastname: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    nic: {
      type: String,
      required: true,
      trim: true,
    },
    dob: {
      type: Date,
      required: true,
    },
    gender: {
      type: String,
      required: true,
      enum: ['male', 'female', 'other'],
    },
    appointmentDate: {
      type: Date,
    },
    appointmentDateKey: {
      type: String,
      index: true,
    },
    appointmentTime: {
      type: String,
      default: '',
      trim: true,
    },
    department: {
      type: String,
      required: true,
      trim: true,
    },
    doctor: {
      firstname: {
        type: String,
        required: true,
      },
      lastname: {
        type: String,
        required: true,
      },
      id: {
        type: String,
      },
    },
    hasVisited: {
      type: Boolean,
      default: false,
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    address: {
      type: String,
      default: '',
    },
    reason: {
      type: String,
      default: '',
    },
    notes: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: [
        'pending',
        'accepted',
        'confirmed',
        'completed',
        'cancelled',
        'rescheduled',
        'rejected',
      ],
      default: 'pending',
      index: true,
    },
    isPaid: {
      type: Boolean,
      default: false,
    },
    consultation: {
      type: Number,
      default: 500,
    },
    cancelledAt: {
      type: Date,
    },
    cancelReason: {
      type: String,
      default: '',
    },
    rescheduledFrom: {
      date: Date,
      time: String,
    },
    statusHistory: {
      type: [StatusHistorySchema],
      default: [],
    },
  },
  { timestamps: true }
);

// Prevent concurrent double bookings for active slots
AppointmentSchema.index(
  { doctorId: 1, appointmentDateKey: 1, appointmentTime: 1 },
  {
    unique: true,
    partialFilterExpression: {
      appointmentDateKey: { $exists: true, $type: 'string', $gt: '' },
      appointmentTime: { $exists: true, $type: 'string', $gt: '' },
      status: { $in: ['pending', 'accepted', 'confirmed', 'rescheduled'] },
    },
  }
);

AppointmentSchema.index({ patientId: 1, appointmentDate: -1 });

const AppointmentModel = mongoose.model('Appointment', AppointmentSchema);
module.exports = AppointmentModel;
