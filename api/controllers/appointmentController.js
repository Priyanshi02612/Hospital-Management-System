const { default: isEmail } = require('validator/lib/isEmail');
const AppointmentModel = require('../models/appointment.model');
const UserModel = require('../models/user.model');

class AppoinmentController {
  postAppointment = async (req, res) => {
    try {
      const appointmentData = req.body.data;
      const userId = req.body.userId;

      const requiredFields = [
        'firstname',
        'lastname',
        'email',
        'phone',
        'gender',
        'dob',
        'nic',
        'department',
      ];

      const missingFields = requiredFields.filter(
        (field) => !appointmentData[field]
      );

      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          error: 'All fields are required.',
        });
      }

      if (
        appointmentData.doctor.firstname === '' ||
        appointmentData.doctor.lastname === ''
      ) {
        return res.status(400).json({
          success: false,
          error: 'Doctor details are missing!',
        });
      }

      // Validate email format
      if (!isEmail(appointmentData.email)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid email format',
        });
      }

      // Validate date of birth
      if (isNaN(new Date(appointmentData.dob).getTime())) {
        return res.status(400).json({
          success: false,
          error: 'Invalid date of birth',
        });
      }

      // Check if doctor exists
      const existingDoctors = await UserModel.find({
        firstname: appointmentData.doctor.firstname,
        lastname: appointmentData.doctor.lastname,
        role: 'doctor',
        doctorDepartment: appointmentData.department,
      });

      if (existingDoctors.length === 0) {
        return res.status(404).json({
          success: false,
          error: 'Doctor not found!',
        });
      }

      if (existingDoctors.length > 1) {
        return res.status(400).json({
          success: false,
          error: 'Doctors Conflict! Please Contact Through Email Or Phone!',
        });
      }

      const doctorId = existingDoctors[0]._id;
      const patientId = userId;

      const appointment = await AppointmentModel.create({
        ...appointmentData,
        doctor: {
          firstname: appointmentData.doctor.firstname,
          lastname: appointmentData.doctor.lastname,
          id: appointmentData.doctor.id,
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
      console.log(error);
      return res.status(500).json({
        success: false,
        error: 'Internal server error!',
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
        error: 'Internal server error',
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
          error: 'Appointment not found',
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
        error: 'Internal server error',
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
          error: 'Appointment not found',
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
        error: 'Internal server error',
      });
    }
  };

  updatePaymentStatus = async (req, res) => {
    try {
      const appointmentId = req.params.id;
      const paymentStatus = req.body.isPaid;

      const existAppointment = await AppointmentModel.findById(appointmentId);

      if (!existAppointment) {
        return res.status(404).json({
          success: false,
          error: 'Appointment not found',
        });
      }

      const appointment = await AppointmentModel.findByIdAndUpdate(
        appointmentId,
        {
          isPaid: paymentStatus,
        }
      );

      return res.status(200).json({
        success: true,
        message: 'Payment status updated successfully',
        data: appointment,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        error: 'Internal server error',
      });
    }
  };

  updateAppointment = async (req, res) => {
    try {
      const appointmentId = req.params.id;
      const appointmentData = req.body;

      const existAppointment = await AppointmentModel.findById(appointmentId);

      if (!existAppointment) {
        return res.status(404).json({
          success: false,
          error: 'Appointment not found',
        });
      }

      const appointment = await AppointmentModel.findByIdAndUpdate(
        appointmentId,
        appointmentData,
        {
          new: true,
          runValidators: true,
        }
      );

      return res.status(200).json({
        success: true,
        message: 'Patient details updated successfully',
        data: appointment,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: 'Internal server error',
      });
    }
  };

  getAppointments = async (req, res) => {
    try {
      const patientId = req.params.id;

      const appointments = await AppointmentModel.find({ patientId });

      if (!appointments.length) {
        return res.status(404).json({
          success: false,
          error: 'Appointments not found!',
        });
      }

      res.status(200).json({
        success: true,
        data: appointments,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: 'Internal server error!',
      });
    }
  };
}
module.exports = new AppoinmentController();
