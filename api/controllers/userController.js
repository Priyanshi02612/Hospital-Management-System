const UserModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const { isEmail } = require('validator');
const cloudinary = require('cloudinary');

class UserController {
  getAllDoctors = async (req, res) => {
    try {
      const doctors = await UserModel.find({ role: 'doctor' });

      if (!doctors.length) {
        return res.status(404).json({
          success: false,
          message: 'No doctors found!',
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
        message: 'Error while fetching doctors!',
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
          message: 'User not found!',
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
          message: 'All fields are required.',
        });
      }

      // Validate email format
      if (!isEmail(user.email)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid email format',
        });
      }

      // Validate date of birth
      if (isNaN(new Date(user.dob).getTime())) {
        return res.status(400).json({
          success: false,
          message: 'Invalid date of birth',
        });
      }

      // Check if user already exists
      const existingUser = await UserModel.findOne({ email: user.email });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'User already exists!',
        });
      }

      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync(user.password, salt);

      user.password = hash;

      const newUser = await UserModel.create({
        ...user,
        role: 'subadmin',
        isAdmin: true,
      });

      res.status(201).json({
        success: true,
        data: newUser,
        message: 'Admin added successfully!',
      });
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
        'password',
        'gender',
        'dob',
        'nic',
        'doctorDepartment',
      ];

      const missingFields = requiredFields.filter((field) => !user[field]);

      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'All fields are required.',
        });
      }

      // Validate email format
      if (!isEmail(user.email)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid email format',
        });
      }

      // Validate date of birth
      if (isNaN(new Date(user.dob).getTime())) {
        return res.status(400).json({
          success: false,
          message: 'Invalid date of birth',
        });
      }

      if (!req.files || Object.keys(req.files).length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Doctor avtar is required!',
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
          message: 'Invalid file format',
        });
      }

      // Check if user already exists
      const existingUser = await UserModel.findOne({ email: user.email });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'Doctor already exists!',
        });
      }

      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync(user.password, salt);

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
        role: 'doctor',
        doctorAvtar: {
          public_id: cloudinaryResponse.public_id,
          url: cloudinaryResponse.secure_url,
        },
        isAdmin: false,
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
      const objectToBeUpdated = req.body.accountData;
      const userId = req.params.id;

      const requiredFields = [
        'firstname',
        'lastname',
        'phone',
        'gender',
        'dob',
        'nic',
      ];

      const missingFields = requiredFields.filter(
        (field) => !objectToBeUpdated[field]
      );

      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          message: 'All fields are required.',
        });
      }

      // Validate date of birth
      if (isNaN(new Date(objectToBeUpdated.dob).getTime())) {
        return res.status(400).json({
          success: false,
          message: 'Invalid date of birth',
        });
      }

      // Check if user already exists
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
}

module.exports = new UserController();
