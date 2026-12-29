const mongoose = require('mongoose');

const HealthPackageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    category: { type: String, default: 'Preventive Care', trim: true },
    recommendedFor: { type: String, default: 'Adults 18+ years' },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number, min: 0 },
    includedTests: { type: [String], default: [] },
    duration: { type: String, default: '2 - 3 hours' },
    fastingRequired: { type: Boolean, default: true },
    reportDelivery: { type: String, default: 'Within 24 hours' },
    isRecommended: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('HealthPackage', HealthPackageSchema);
