const mongoose = require('mongoose');

const MedicalRecordSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Appointment',
    },
    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    doctorName: { type: String, default: '' },
    department: { type: String, default: '' },
    title: { type: String, required: true, trim: true },
    recordType: {
      type: String,
      enum: ['prescription', 'lab_report', 'diagnosis', 'discharge_summary'],
      default: 'diagnosis',
    },
    summary: { type: String, default: '' },
    diagnosis: { type: String, default: '' },
    prescriptions: [
      {
        medication: String,
        dosage: String,
        frequency: String,
        duration: String,
      },
    ],
    visitDate: { type: Date, default: Date.now },
    attachmentUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

MedicalRecordSchema.index({ patientId: 1, visitDate: -1 });

module.exports = mongoose.model('MedicalRecord', MedicalRecordSchema);
