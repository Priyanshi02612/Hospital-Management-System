const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  firstname: {
    type: String,
    required: true,
  },
  lastname: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: Number,
    required: true,
  },
  nic: {
    type: String,
    required: true,
  },
  dob: {
    type: Date,
    required: true,
  },
  gender: {
    type: String,
    required: true,
    enum: ['male', 'female'],
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
    enum: ['admin', 'patient', 'doctor'],
  },
  doctorDepartment: {
    type: String,
  },
  doctorAvtar: {
    public_id: String,
    url: String,
  },
  isAdmin: { type: Boolean, default: false },
});

const UserModel = mongoose.model('User', UserSchema);

module.exports = UserModel;
