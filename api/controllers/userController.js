const UserModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const { isEmail } = require('validator');
const cloudinary = require('cloudinary');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.USER,
    pass: process.env.APP_PASSWORD,
  },
});

class UserController {
  getAllDoctors = async (req, res) => {
    try {
      const doctors = await UserModel.find({ role: 'doctor' });

      if (!doctors.length) {
        return res.status(404).json({
          success: false,
          error: 'No doctors found!',
        });
      }

      res.status(200).json({
        success: true,
        data: doctors,
        message: 'Doctors fetched successfully!',
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        error: 'Error while fetching doctors!',
      });
    }
  };

  getUserDetails = async (req, res) => {
    try {
      const { id } = req.params;

      const user = await UserModel.findById(id);

      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found!',
        });
      }

      res.status(200).json({
        success: true,
        data: user,
        message: 'User fetched successfully!',
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        error: 'Error while fetching user!',
      });
    }
  };

  addAdmin = async (req, res) => {
    try {
      const user = req.body.data;

      const requiredFields = [
        'firstname',
        'lastname',
        'email',
        'phone',
        'password',
        'gender',
        'dob',
        'nic',
      ];

      const missingFields = requiredFields.filter((field) => !user[field]);

      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          error: 'All fields are required.',
        });
      }

      // Validate email format
      if (!isEmail(user.email)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid email format',
        });
      }

      // Validate date of birth
      if (isNaN(new Date(user.dob).getTime())) {
        return res.status(400).json({
          success: false,
          error: 'Invalid date of birth',
        });
      }

      // Check if user already exists
      const existingUser = await UserModel.findOne({ email: user.email });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          error: 'User already exists!',
        });
      }

      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync(user.password, salt);

      user.password = hash;

      const newUser = await UserModel.create({
        ...user,
        role: 'subadmin',
      });

      if (newUser) {
        const { generate: generateReferralCode } = await import(
          'referral-codes'
        );

        const reference = generateReferralCode({
          length: 8,
          count: 1,
          charset: '0123456789',
        });

        transporter.sendMail({
          from: process.env.USER,
          to: newUser.email,
          subject: 'ZeeCare Medico Admin Panel Access',
          html: `<h2>ZeeCare Medico Admin Panel Access</h2>
                <p>Hello ${newUser.firstname} ${newUser.lastname},</p>
                <p>We are pleased to inform you that you have been added as a sub-administrator to the ZeeCare Medico admin panel. This role grants you access to manage various administrative functions.</p>
                <p>Please use the following reference code to sign in:</p>
                <p><strong>${reference[0]}</strong></p>
                <p>And your password will be</p>
                <ol><li>First 3 characters of your firstname.</li>
                <li>Last 4 letters of your phone.</li></ol>
                <p>For example: zee1234</p>
                <p>If you have any questions or need further assistance, please do not hesitate to contact us.</p>
                <p>Best regards,<br><b>ZeeCare Medico Team</b></p>`,
        });

        const updatedUser = await UserModel.findByIdAndUpdate(
          newUser._id,
          { reference: reference[0] },
          { new: true }
        );
        res.status(201).json({
          success: true,
          data: updatedUser,
          message: 'Admin added successfully!',
        });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        error: 'Error while creating user!',
      });
    }
  };

  addNewDoctor = async (req, res) => {
    try {
      const user = req.body;

      const requiredFields = [
        'firstname',
        'lastname',
        'email',
        'phone',
        'gender',
        'dob',
        'nic',
        'doctorDepartment',
      ];

      const missingFields = requiredFields.filter((field) => !user[field]);

      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          error: 'All fields are required.',
        });
      }

      // Validate email format
      if (!isEmail(user.email)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid email format',
        });
      }

      // Validate date of birth
      if (isNaN(new Date(user.dob).getTime())) {
        return res.status(400).json({
          success: false,
          error: 'Invalid date of birth',
        });
      }

      if (!req.files || Object.keys(req.files).length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Doctor avtar is required!',
        });
      }

      const { docAvtar } = req.files;

      const validFormats = [
        'image/png',
        'image/jpeg',
        'image/jpg',
        'image/webp',
      ];

      if (!validFormats.includes(docAvtar.mimetype)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid file format',
        });
      }

      // Check if user already exists
      const existingUser = await UserModel.findOne({ email: user.email });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          error: 'Doctor already exists!',
        });
      }

      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync('random#1234', salt);

      user.password = hash;

      const cloudinaryResponse = await cloudinary.uploader.upload(
        docAvtar.tempFilePath
      );

      if (!cloudinaryResponse || cloudinaryResponse.error) {
        return res.status(500).json({
          success: false,
          message: 'Something went wrong',
        });
      }

      const newUser = await UserModel.create({
        ...user,
        doctorAvtar: {
          public_id: cloudinaryResponse.public_id,
          url: cloudinaryResponse.secure_url,
        },
        role: 'doctor',
      });

      res.status(201).json({
        success: true,
        data: newUser,
        message: 'Doctor added successfully!',
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        error: 'Error while adding new doctor!',
      });
    }
  };

  updateUser = async (req, res) => {
    try {
      const objectToBeUpdated = req.body.data;
      const userId = req.params.id;

      const updatedUser = await UserModel.findByIdAndUpdate(
        userId,
        objectToBeUpdated,
        { new: true }
      );

      res.status(200).json({
        success: true,
        message: 'User updated successfully!',
        data: updatedUser,
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        error: 'Error while updating user!',
      });
    }
  };

  getDoctorsByDepartment = async (req, res) => {
    try {
      const department = req.query.department;
      const gender = req.query.gender;

      if (department === 'all') {
        const doctors = await UserModel.find({
          gender: gender,
          role: 'doctor',
        });

        if (!doctors.length) {
          return res.status(404).json({
            success: false,
            error: 'No doctors found!',
          });
        }

        return res.status(200).json({
          success: true,
          data: doctors,
          message: 'Doctors fetched successfully!',
        });
      }

      if (department && gender === '') {
        const doctors = await UserModel.find({ doctorDepartment: department });

        if (!doctors.length) {
          return res.status(404).json({
            success: false,
            error: 'No doctors found!',
          });
        }

        return res.status(200).json({
          success: true,
          data: doctors,
          message: 'Doctors fetched successfully!',
        });
      }

      const doctors = await UserModel.find({
        doctorDepartment: department,
        gender: gender,
      });

      if (!doctors.length) {
        return res.status(404).json({
          success: false,
          error: 'No doctors found!',
        });
      }

      res.status(200).json({
        success: true,
        data: doctors,
        message: 'Doctors fetched successfully!',
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        error: 'Error while fetching doctors!',
      });
    }
  };

  updatePassword = async (req, res) => {
    try {
      const userId = req.body.userId;
      const password = req.body.password;

      const user = await UserModel.findById({ _id: userId });

      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found!',
        });
      }

      const isPassword = await bcrypt.compareSync(password.old, user.password);

      if (!isPassword) {
        return res.status(400).json({
          success: false,
          error: 'Old password is incorrect!',
        });
      }

      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync(password.new, salt);

      await UserModel.findByIdAndUpdate({ _id: userId }, { password: hash });

      res.status(200).json({
        success: true,
        message: 'Password updated successfully!',
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        error: 'Error while forgot password!',
      });
    }
  };

  updateProfilePicture = async (req, res) => {
    try {
      const userId = req.params.id;
      const profilePic = req.files.file;

      if (!req.files || Object.keys(req.files).length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Profile picture is required!',
        });
      }

      const validFormats = [
        'image/png',
        'image/jpeg',
        'image/jpg',
        'image/webp',
      ];

      if (!validFormats.includes(profilePic.mimetype)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid file format',
        });
      }

      const cloudinaryResponse = await cloudinary.uploader.upload(
        profilePic.tempFilePath
      );

      if (!cloudinaryResponse || cloudinaryResponse.error) {
        return res.status(500).json({
          success: false,
          message: 'Something went wrong',
        });
      }

      const updatedUser = await UserModel.findByIdAndUpdate(
        userId,
        {
          avtar: {
            public_id: cloudinaryResponse.public_id,
            url: cloudinaryResponse.secure_url,
          },
        },
        { new: true }
      );

      res.status(200).json({
        success: true,
        message: 'Profile picture updated successfully',
        data: updatedUser,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: 'Something went wrong',
      });
    }
  };
}

module.exports = new UserController();
