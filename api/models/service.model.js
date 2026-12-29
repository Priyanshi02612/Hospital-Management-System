const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    departmentSlug: { type: String, required: true, lowercase: true, trim: true, index: true },
    departmentName: { type: String, required: true },
    icon: { type: String, default: 'HeartPulse' },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    features: { type: [String], default: [] },
    preparationInfo: { type: String, default: '' },
    estimatedDuration: { type: String, default: '30 - 45 mins' },
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', ServiceSchema);
