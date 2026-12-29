const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const UserModel = require('../models/user.model');
const NotificationService = require('../services/notification.service');
const config = require('../config');
const { assertEmail, assertRequiredFields, assertValidDate, assertPasswordStrength } = require('../validators');

const sanitizeUser = (userDoc) => {
  if (!userDoc) return null;
  const obj = userDoc.toObject ? userDoc.toObject() : { ...userDoc };
  delete obj.password;
  delete obj.resetPasswordToken;
  delete obj.resetPasswordExpires;
  delete obj.reference;
  return obj;
};

const signToken = (user) =>
  jwt.sign(
    {
      id: user._id.toString(),
      role: user.role,
    },
    config.jwtSecret,
    {
      expiresIn: config.jwtExpiresIn,
    }
  );

const createMailTransporter = () => {
  if (!config.mail.user || !config.mail.pass) return null;
  return nodemailer.createTransport({
    service: 'gmail',
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: config.mail.user,
      pass: config.mail.pass,
    },
  });
};

class AuthController {
  patientRegister = async (req, res, next) => {
    try {
      const user = req.body.data || req.body;

      assertRequiredFields(user, [
        'firstname',
        'lastname',
        'email',
        'phone',
        'password',
        'gender',
        'dob',
        'nic',
      ]);
      assertEmail(user.email);
      assertValidDate(user.dob, 'date of birth');
      assertPasswordStrength(user.password);

      const normalizedEmail = String(user.email).toLowerCase().trim();
      const existingUser = await UserModel.findOne({ email: normalizedEmail });
      if (existingUser) {
        return res.status(409).json({
          success: false,
          error: 'An account with this email already exists.',
          message: 'An account with this email already exists.',
        });
      }

      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync(user.password, salt);

      const newUser = await UserModel.create({
        firstname: user.firstname,
        lastname: user.lastname,
        email: normalizedEmail,
        phone: String(user.phone),
        nic: user.nic,
        dob: user.dob,
        gender: user.gender,
        address: user.address || '',
        bloodGroup: user.bloodGroup || '',
        password: hash,
        role: 'patient',
        isActive: true,
      });

      const token = signToken(newUser);

      await NotificationService.createNotification({
        userId: newUser._id,
        title: 'Welcome to ZeeCare Medical Center',
        message: 'Your patient account has been created. You can now book appointments and manage your health profile.',
        type: 'system',
        link: '/dashboard',
      });

      return res.status(201).json({
        success: true,
        data: sanitizeUser(newUser),
        token,
        message: 'User registered successfully!',
      });
    } catch (error) {
      return next(error);
    }
  };

  login = async (req, res, next) => {
    try {
      const user = req.body.data || req.body;

      assertRequiredFields(user, ['email', 'password']);
      assertEmail(user.email);

      const normalizedEmail = String(user.email).toLowerCase().trim();
      const existingUser = await UserModel.findOne({ email: normalizedEmail });

      if (!existingUser || existingUser.isActive === false) {
        return res.status(401).json({
          success: false,
          error: 'Invalid email or password.',
          message: 'Invalid email or password.',
        });
      }

      // Admin reference code verification when signing into admin portal or when admin account requires reference
      if ((existingUser.role === 'mainadmin' || existingUser.role === 'subadmin') && existingUser.reference) {
        if (!user.reference || existingUser.reference !== user.reference) {
          return res.status(401).json({
            success: false,
            error: 'Reference code is invalid.',
            message: 'Reference code is invalid.',
          });
        }
      }

      const isPassword = bcrypt.compareSync(user.password, existingUser.password || '');
      if (!isPassword) {
        return res.status(401).json({
          success: false,
          error: 'Invalid email or password.',
          message: 'Invalid email or password.',
        });
      }

      const token = signToken(existingUser);

      return res.status(200).json({
        success: true,
        message: 'Login successful!',
        data: sanitizeUser(existingUser),
        role: existingUser.role,
        token,
      });
    } catch (error) {
      return next(error);
    }
  };

  googleLogin = async (req, res, next) => {
    try {
      const user = req.body.data || req.body;
      assertEmail(user?.email);

      const normalizedEmail = String(user.email).toLowerCase().trim();
      const existingUser = await UserModel.findOne({ email: normalizedEmail });

      if (existingUser?.role === 'subadmin' || existingUser?.role === 'mainadmin') {
        return res.status(403).json({
          success: false,
          error: 'Admin accounts cannot sign in via Google.',
          message: 'Admin accounts cannot sign in via Google.',
        });
      }

      if (existingUser) {
        const token = signToken(existingUser);
        return res.status(200).json({
          success: true,
          message: 'Login successful!',
          data: sanitizeUser(existingUser),
          role: existingUser.role,
          token,
        });
      }

      const randomSecret = crypto.randomBytes(16).toString('hex');
      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync(randomSecret, salt);

      const newUser = await UserModel.create({
        firstname: user.given_name || user.name || 'Patient',
        lastname: user.family_name || '',
        email: normalizedEmail,
        password: hash,
        role: 'patient',
        isActive: true,
        avtar: user.picture ? { url: user.picture } : undefined,
      });

      const token = signToken(newUser);

      return res.status(200).json({
        success: true,
        message: 'Login successful!',
        data: sanitizeUser(newUser),
        role: newUser.role,
        token,
      });
    } catch (error) {
      return next(error);
    }
  };

  forgotPassword = async (req, res, next) => {
    try {
      // Backward compatibility for legacy { userId, password: { old, new } } calls
      if (req.body.userId && req.body.password) {
        const { userId, password } = req.body;
        const user = await UserModel.findById(userId);
        if (!user) {
          return res.status(404).json({ success: false, error: 'User not found!' });
        }
        const isPassword = bcrypt.compareSync(password.old, user.password);
        if (!isPassword) {
          return res.status(400).json({ success: false, error: 'Old password is incorrect!' });
        }
        assertPasswordStrength(password.new);
        const hash = bcrypt.hashSync(password.new, bcrypt.genSaltSync(10));
        await UserModel.findByIdAndUpdate(userId, { password: hash });
        return res.status(200).json({ success: true, message: 'Password updated successfully!' });
      }

      // Standard email-based forgot password token flow
      const email = req.body.email || req.body.data?.email;
      assertEmail(email);

      const normalizedEmail = String(email).toLowerCase().trim();
      const user = await UserModel.findOne({ email: normalizedEmail, isActive: { $ne: false } });

      // Always respond generically to prevent email enumeration
      const genericMsg =
        'If an account exists with this email, password reset instructions have been sent.';

      if (!user) {
        return res.status(200).json({
          success: true,
          message: genericMsg,
        });
      }

      const rawToken = crypto.randomBytes(32).toString('hex');
      const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

      user.resetPasswordToken = hashedToken;
      user.resetPasswordExpires = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes
      await user.save({ validateBeforeSave: false });

      const resetUrl = `${config.frontendUrl}/reset-password?token=${rawToken}`;
      const transporter = createMailTransporter();
      if (transporter) {
        try {
          await transporter.sendMail({
            from: config.mail.user,
            to: user.email,
            subject: 'ZeeCare Medical Center — Password Reset Request',
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #172B3D;">
                <h2 style="color: #174B87;">Reset Your ZeeCare Password</h2>
                <p>Hello ${user.firstname || 'Patient'},</p>
                <p>We received a request to reset your password. Click the button below within 30 minutes to set a new password:</p>
                <p style="margin: 24px 0;">
                  <a href="${resetUrl}" style="background: #174B87; color: #fff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: bold;">Reset Password</a>
                </p>
                <p style="font-size: 13px; color: #64748B;">If you did not request this, you can safely ignore this email.</p>
              </div>
            `,
          });
        } catch (mailError) {
          console.error('Reset password email error:', mailError.message);
        }
      }

      return res.status(200).json({
        success: true,
        message: genericMsg,
        ...(config.env === 'development' ? { devResetToken: rawToken, devResetUrl: resetUrl } : {}),
      });
    } catch (error) {
      return next(error);
    }
  };

  resetPassword = async (req, res, next) => {
    try {
      const token = req.body.token || req.params.token;
      const password = req.body.password || req.body.newPassword;

      if (!token) {
        return res.status(400).json({
          success: false,
          error: 'Reset token is required.',
          message: 'Reset token is required.',
        });
      }
      assertPasswordStrength(password);

      const hashedToken = crypto.createHash('sha256').update(String(token)).digest('hex');

      const user = await UserModel.findOne({
        resetPasswordToken: hashedToken,
        resetPasswordExpires: { $gt: new Date() },
      }).select('+resetPasswordToken +resetPasswordExpires');

      if (!user) {
        return res.status(400).json({
          success: false,
          error: 'Reset token is invalid or has expired.',
          message: 'Reset token is invalid or has expired.',
        });
      }

      const salt = bcrypt.genSaltSync(10);
      user.password = bcrypt.hashSync(password, salt);
      user.resetPasswordToken = undefined;
      user.resetPasswordExpires = undefined;
      await user.save({ validateBeforeSave: false });

      await NotificationService.createNotification({
        userId: user._id,
        title: 'Password Updated',
        message: 'Your account password was recently reset.',
        type: 'security',
      });

      return res.status(200).json({
        success: true,
        message: 'Password has been reset successfully. You can now sign in.',
      });
    } catch (error) {
      return next(error);
    }
  };

  getMe = async (req, res) => {
    return res.status(200).json({
      success: true,
      data: sanitizeUser(req.authUser),
    });
  };
}

module.exports = new AuthController();
