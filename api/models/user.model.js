const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    firstname: { type: String, trim: true },
    lastname: { type: String, trim: true },
    email: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    phone: { type: String, trim: true },
    nic: { type: String, trim: true },
    dob: { type: Date },
    gender: {
      type: String,
      enum: ['male', 'female', 'other'],
    },
    password: { type: String },
    role: {
      type: String,
      enum: ['mainadmin', 'subadmin', 'patient', 'doctor'],
      default: 'patient',
      index: true,
    },
    // Doctor-specific fields
    doctorDepartment: { type: String, trim: true, lowercase: true, index: true },
    doctorAvtar: {
      public_id: String,
      url: String,
    },
    reference: { type: String },
    fees: { type: Number, default: 500, min: 0 },
    qualification: { type: String, default: 'MBBS, MD' },
    specialization: { type: String, default: '' },
    experienceYears: { type: Number, default: 5, min: 0 },
    bio: { type: String, default: '' },
    languages: { type: [String], default: ['English', 'Hindi'] },
    isAvailable: { type: Boolean, default: true },
    isPublic: { type: Boolean, default: true },
    isActive: { type: Boolean, default: true, index: true },
    rating: { type: Number, default: 4.8, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
    // Patient-specific fields
    avtar: {
      public_id: String,
      url: String,
    },
    address: { type: String, default: '' },
    bloodGroup: { type: String, default: '' },
    emergencyContact: {
      name: { type: String, default: '' },
      phone: { type: String, default: '' },
      relation: { type: String, default: '' },
    },
    notificationPreferences: {
      email: { type: Boolean, default: true },
      appointments: { type: Boolean, default: true },
      newsletter: { type: Boolean, default: false },
    },
    resetPasswordToken: { type: String, select: false },
    resetPasswordExpires: { type: Date, select: false },
  },
  { timestamps: true }
);

UserSchema.index({ role: 1, isActive: 1, isPublic: 1, doctorDepartment: 1 });

const UserModel = mongoose.model('User', UserSchema);

module.exports = UserModel;
