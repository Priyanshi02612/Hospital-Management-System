const mongoose = require('mongoose');

const DepartmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    icon: { type: String, default: 'Stethoscope' },
    imageKey: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    conditionsTreated: { type: [String], default: [] },
    facilities: { type: [String], default: [] },
    headDoctorName: { type: String, default: '' },
    emergencySupport: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Department', DepartmentSchema);
