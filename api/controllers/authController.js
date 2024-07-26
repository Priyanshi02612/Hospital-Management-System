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

      // Find existing user by email
      const existingUser = await UserModel.findOne({
        email: user.email,
      });

      // If user doesn't exist, return error message
      if (!existingUser) {
        return res.status(400).json({
          success: false,
          message: 'User with this email does not exist.',
        });
      }

      const isPassword = await bcrypt.compareSync(
        user.password,
        existingUser.password
      );

      if (!isPassword || user.email !== existingUser.email) {
        return res.status(400).json({
          success: false,
          message: 'Incorrect credentials.',
        });
      }

      const token = jwt.sign(
        {
          id: existingUser._id,
          isAdmin: existingUser.isAdmin,
        },
        process.env.JWT_SECRET_KEY,
        {
          expiresIn: process.env.JWTExpires,
        }
      );

      const { password, isAdmin, ...otherDetails } = existingUser._doc;

      res
        .cookie('access_token', token, {
          httpOnly: true,
          maxAge: new Date(
            Date.now() + process.env.CookieExpires * 24 * 60 * 60 * 1000
          ),
        })
        .status(200)
        .json({
          success: true,
          message: 'Login successfull!',
          data: { ...otherDetails },
        });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        error: 'Error while logining user!',
      });
    }
  };

  logout = async (req, res) => {
    try {
      res
        .cookie('access_token', '', {
          httpOnly: true,
          maxAge: 0,
        })
        .status(200)
        .json({
          success: true,
          message: 'Logout successfull!',
        });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        error: 'Error while logging out!',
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

      // If user doesn't exist, return error message
      if (existingUser) {
        const token = jwt.sign(
          {
            id: existingUser._id,
            isAdmin: existingUser.isAdmin,
          },
          process.env.JWT_SECRET_KEY,
          {
            expiresIn: process.env.JWTExpires,
          }
        );

        const { password, isAdmin, ...otherDetails } = existingUser._doc;

        return res
          .cookie('access_token', token, {
            httpOnly: true,
            maxAge: new Date(
              Date.now() + process.env.CookieExpires * 24 * 60 * 60 * 1000
            ),
          })
          .status(200)
          .json({
            success: true,
            message: 'Login successfull!',
            data: { ...otherDetails },
          });
      }

      const newUser = await UserModel.create({
        ...user,
        firstname: user.family_name,
        lastname: user.given_name,
        role: 'patient',
      });

      const token = jwt.sign(
        {
          id: newUser._id,
          isAdmin: newUser.isAdmin,
        },
        process.env.JWT_SECRET_KEY,
        {
          expiresIn: process.env.JWTExpires,
        }
      );

      const { password, isAdmin, ...otherDetails } = newUser._doc;

      res
        .cookie('access_token', token, {
          httpOnly: true,
          maxAge: new Date(
            Date.now() + process.env.CookieExpires * 24 * 60 * 60 * 1000
          ),
        })
        .status(200)
        .json({
          success: true,
          message: 'Login successfull!',
          data: { ...otherDetails },
        });
    } catch (error) {
      console.log(error);
      res.status(500).json({
        success: false,
        error: 'Error while logining user!',
      });
    }
  };
}
module.exports = new AuthController();
