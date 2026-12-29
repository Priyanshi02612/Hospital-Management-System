const mongoose = require('mongoose');

const HospitalSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'default', unique: true },
    hospitalName: { type: String, default: 'ZeeCare Medical Center' },
    shortName: { type: String, default: 'ZeeCare' },
    tagline: { type: String, default: 'Trusted Healthcare for Your Family' },
    phone: { type: String, default: '+91 261 234 5678' },
    emergencyPhone: { type: String, default: '+91 98765 43210' },
    email: { type: String, default: 'info@zeecare.com' },
    careersEmail: { type: String, default: 'careers@zeecare.com' },
    address: {
      type: String,
      default: 'Ring Road, Athwa Gate, Surat, Gujarat 395001, India',
    },
    directionsUrl: {
      type: String,
      default: 'https://maps.google.com/?q=Surat+Gujarat+India',
    },
    workingHours: {
      weekdays: { type: String, default: 'Mon - Fri: 09:00 AM - 08:00 PM' },
      saturday: { type: String, default: 'Saturday: 09:00 AM - 05:00 PM' },
      sunday: { type: String, default: 'Sunday: 24/7 Emergency Services Only' },
    },
    emergency24x7: { type: Boolean, default: true },
    currency: { type: String, default: 'INR' },
    currencySymbol: { type: String, default: '₹' },
    serviceFee: { type: Number, default: 100 },
    yearsOfExperience: { type: Number, default: 18 },
    patientsServedCount: { type: Number, default: 50000 },
    aboutHeading: {
      type: String,
      default: 'Comprehensive Clinical Excellence Under One Roof',
    },
    aboutSummary: {
      type: String,
      default:
        'ZeeCare Medical Center combines multidisciplinary medical expertise, modern diagnostic infrastructure, and compassionate patient-centered care to serve families with trust and clinical precision.',
    },
    mission: {
      type: String,
      default:
        'To deliver accessible, evidence-based, and ethical healthcare with clinical excellence and human compassion.',
    },
    vision: {
      type: String,
      default:
        'To be the region’s most trusted healthcare institution recognized for patient safety, medical innovation, and community wellness.',
    },
    infrastructureHighlights: {
      type: [String],
      default: [
        'Modern 250+ bed multi-specialty clinical facility',
        'Advanced 3T MRI, CT Scan & Digital Pathology Lab',
        'Modular Operation Theatres & 24/7 ICU Care',
        'Board-certified specialists across 9+ departments',
      ],
    },
    socialLinks: {
      facebook: { type: String, default: 'https://facebook.com' },
      twitter: { type: String, default: 'https://twitter.com' },
      instagram: { type: String, default: 'https://instagram.com' },
      linkedin: { type: String, default: 'https://linkedin.com' },
    },
    cancellationPolicyHours: { type: Number, default: 4 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('HospitalSettings', HospitalSettingsSchema);
