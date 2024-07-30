const { default: isEmail } = require('validator/lib/isEmail');
const AppointmentModel = require('../models/appointment.model');
const UserModel = require('../models/user.model');

class AppoinmentController {
  postAppointment = async (req, res) => {
    try {
      const appointmentData = req.body.data;

      const requiredFields = [
        'firstname',
        'lastname',
        'email',
        'phone',
        'gender',
        'dob',
        'nic',
        'appointmentDate',
        'department',
        'doctor_firstname',
        'doctor_lastname',
        'hasVisited',
        'address',
      ];

      const missingFields = requiredFields.filter(
        (field) => !appointmentData[field]
      );

      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'All fields are required.',
        });
      }

      // Validate email format
      if (!isEmail(appointmentData.email)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid email format',
        });
      }

      // Validate date of birth
      if (isNaN(new Date(appointmentData.dob).getTime())) {
        return res.status(400).json({
          success: false,
          message: 'Invalid date of birth',
        });
      }

      // Check if doctor exists
      const existingDoctors = await UserModel.find({
        firstname: appointmentData.doctor_firstname,
        lastname: appointmentData.doctor_lastname,
        role: 'doctor',
        doctorDepartment: appointmentData.department,
      });

      if (existingDoctors.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Doctor not found!',
        });
      }

      if (existingDoctors.length > 1) {
        return res.status(400).json({
          success: false,
          message: 'Doctors Conflict! Please Contact Through Email Or Phone!',
        });
      }

      const doctorId = existingDoctors[0]._id;

      const patientId = req.user.id;

      await AppointmentModel.collection.dropIndex({ email: 1 });

      const appointment = await AppointmentModel.create({
        ...appointmentData,
        doctor: {
          firstname: appointmentData.doctor_firstname,
          lastname: appointmentData.doctor_lastname,
        },
        doctorId,
        patientId,
      });

      return res.status(201).json({
        success: true,
        message: 'Appointment sent successfully',
        data: appointment,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: 'Internal server error!',
      });
    }
  };

  getAllAppointment = async (req, res) => {
    try {
      const appointments = await AppointmentModel.find();
      return res.status(200).json({
        success: true,
        message: 'All appointments',
        data: appointments,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error',
      });
    }
  };

  updateStatus = async (req, res) => {
    try {
      const appointmentId = req.params.id;

      const appointment = await AppointmentModel.findById(appointmentId);

      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found',
        });
      }

      const updatedAppointment = await AppointmentModel.findByIdAndUpdate(
        appointmentId,
        { status: req.body.status },
        { new: true }
      );

      return res.status(200).json({
        success: true,
        message: 'Appointment status updated successfully',
        data: updatedAppointment,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error',
      });
    }
  };

  delete = async (req, res) => {
    try {
      const appointmentId = req.params.id;

      const appointment = await AppointmentModel.findById(appointmentId);

      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found',
        });
      }

      await AppointmentModel.findByIdAndDelete(appointmentId);

      return res.status(200).json({
        success: true,
        message: 'Appointment deleted successfully',
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error',
      });
    }
  };
}
module.exports = new AppoinmentController();
