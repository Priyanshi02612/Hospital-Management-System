const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  firstname: { type: String },
  lastname: { type: String },
  email: {
    type: String,
    unique: true,
  },
  phone: { type: Number },
  nic: { type: String },
  dob: { type: Date },
  gender: {
    type: String,
    enum: ['male', 'female'],
  },
  password: { type: String },
  role: {
    type: String,
    enum: ['mainadmin', 'subadmin', 'patient', 'doctor'],
  },
  doctorDepartment: { type: String },
  doctorAvtar: {
    public_id: String,
    url: String,
    type: Object,
  },
  reference: { type: String },
  fees: { type: Number },
  avtar: {
    public_id: String,
    url: String,
    type: Object,
  },
});

const UserModel = mongoose.model('User', UserSchema);

module.exports = UserModel;
