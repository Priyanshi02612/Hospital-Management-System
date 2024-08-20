const UserModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const { isEmail } = require('validator');
const jwt = require('jsonwebtoken');

class AuthController {
  patientRegister = async (req, res) => {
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

      const newUser = await UserModel.create({ ...user, role: 'patient' });

      res.status(201).json({
        success: true,
        data: newUser,
        message: 'User registered successfully!',
      });
    } catch (error) {
      console.error('Error details:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Error while registering user!',
      });
    }
  };

  login = async (req, res) => {
    try {
      const user = req.body.data;

      const requiredFields = ['email', 'password'];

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

      if (user.reference === '') {
        return res.status(401).json({
          success: false,
          error: 'Reference code is required.',
        });
      }

      // Find existing user by email
      const existingUser = await UserModel.findOne({
        email: user.email,
      });

      if (!existingUser) {
        return res.status(400).json({
          success: false,
          error: 'User with this email does not exist.',
        });
      }

      if (existingUser.reference !== user.reference) {
        return res.status(401).json({
          success: false,
          error: 'Reference code is invalid.',
        });
      }

      const isPassword = await bcrypt.compareSync(
        user.password,
        existingUser.password
      );

      if (!isPassword || user.email !== existingUser.email) {
        return res.status(400).json({
          success: false,
          error: 'Incorrect credentials.',
        });
      }

      const token = jwt.sign(
        {
          id: existingUser._id,
          role: existingUser.role,
        },
        process.env.JWT_SECRET_KEY,
        {
          expiresIn: process.env.JWTExpires,
        }
      );

      const { password, role, ...otherDetails } = existingUser._doc;

      res.status(200).json({
        success: true,
        message: 'Login successfull!',
        data: { ...otherDetails },
        token: token,
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        error: 'Error while logining user!',
      });
    }
  };

  googleLogin = async (req, res) => {
    try {
      const user = req.body.data;

      // Find existing user by email
      const existingUser = await UserModel.findOne({
        email: user.email,
      });

      if (
        existingUser?.role === 'subadmin' ||
        existingUser?.role === 'mainadmin'
      ) {
        return res.status(400).json({
          success: false,
          error: 'Admin cannot login via google.',
        });
      }

      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync('random@123', salt);

      // If user doesn't exist, return error message
      if (existingUser) {
        const token = jwt.sign(
          {
            id: existingUser._id,
            role: existingUser.role,
          },
          process.env.JWT_SECRET_KEY,
          {
            expiresIn: process.env.JWTExpires,
          }
        );

        const { password, role, ...otherDetails } = existingUser._doc;

        return res.status(200).json({
          success: true,
          message: 'Login successfull!',
          data: { ...otherDetails },
          token: token,
        });
      }

      const newUser = await UserModel.create({
        ...user,
        firstname: user.given_name,
        lastname: user.family_name,
        password: hash,
        role: 'patient',
      });

      const token = jwt.sign(
        {
          id: newUser._id,
          role: newUser.role,
        },
        process.env.JWT_SECRET_KEY,
        {
          expiresIn: process.env.JWTExpires,
        }
      );

      const { password, role, ...otherDetails } = newUser._doc;

      res.status(200).json({
        success: true,
        message: 'Login successfull!',
        data: { ...otherDetails },
        token: token,
      });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        error: 'Error while logining user!',
      });
    }
  };

  forgotPassword = async (req, res) => {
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
}
module.exports = new AuthController();
