const mongoose = require('mongoose');

const TestimonialSchema = new mongoose.Schema(
  {
    patientDisplayName: { type: String, required: true, trim: true },
    avatarUrl: { type: String, default: '' },
    hasAvatarConsent: { type: Boolean, default: false },
    hasPublishConsent: { type: Boolean, default: true },
    rating: { type: Number, required: true, min: 1, max: 5, default: 5 },
    feedback: { type: String, required: true, trim: true },
    department: { type: String, default: 'General Medicine' },
    visitDate: { type: Date, default: Date.now },
    isApproved: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Testimonial', TestimonialSchema);
