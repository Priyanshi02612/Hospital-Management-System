const bcrypt = require('bcryptjs');
const cloudinary = require('cloudinary');
const nodemailer = require('nodemailer');
const UserModel = require('../models/user.model');
const DoctorSchedule = require('../models/doctorSchedule.model');
const { AvailabilityService } = require('../services/availability.service');
const { escapeRegex } = require('../utils/sanitize');
const { assertEmail, assertRequiredFields, assertValidDate, assertPasswordStrength, parsePagination } = require('../validators');
const config = require('../config');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: config.mail.user,
    pass: config.mail.pass,
  },
});

const PUBLIC_DOCTOR_FIELDS =
  '_id firstname lastname email phone gender doctorDepartment doctorAvtar fees qualification specialization experienceYears bio languages isAvailable isPublic isActive rating reviewCount createdAt';

const sanitizeUser = (userDoc) => {
  if (!userDoc) return null;
  const obj = userDoc.toObject ? userDoc.toObject() : { ...userDoc };
  delete obj.password;
  delete obj.resetPasswordToken;
  delete obj.resetPasswordExpires;
  delete obj.reference;
  return obj;
};

const buildDoctorFilter = (query = {}, isAdmin = false) => {
  const {
    search,
    department,
    specialization,
    gender,
    available,
    minFee,
    maxFee,
    includeInactive,
  } = query;

  const andConditions = [{ role: 'doctor' }];

  if (includeInactive !== 'true' || !isAdmin) {
    andConditions.push({ isActive: { $ne: false } });
    andConditions.push({ isPublic: { $ne: false } });
  }

  if (department && department.toLowerCase() !== 'all') {
    andConditions.push({
      doctorDepartment: new RegExp(`^${escapeRegex(department.trim())}$`, 'i'),
    });
  }

  if (specialization && specialization.toLowerCase() !== 'all') {
    const specRegex = new RegExp(escapeRegex(specialization.trim()), 'i');
    andConditions.push({
      $or: [{ specialization: specRegex }, { doctorDepartment: specRegex }],
    });
  }

  if (gender && gender !== 'all') {
    andConditions.push({
      gender: new RegExp(`^${escapeRegex(gender.trim())}$`, 'i'),
    });
  }

  if (available === 'true') {
    andConditions.push({ isAvailable: { $ne: false } });
  } else if (available === 'false') {
    andConditions.push({ isAvailable: false });
  }

  const hasMin = minFee !== undefined && minFee !== '' && !Number.isNaN(Number(minFee));
  const hasMax = maxFee !== undefined && maxFee !== '' && !Number.isNaN(Number(maxFee));
  if (hasMin || hasMax) {
    const feeCond = {};
    if (hasMin) feeCond.$gte = Number(minFee);
    if (hasMax) feeCond.$lte = Number(maxFee);

    // Treat legacy doctors without a stored `fees` field as default ₹500
    const defaultInRange =
      (!hasMin || 500 >= Number(minFee)) && (!hasMax || 500 <= Number(maxFee));
    if (defaultInRange) {
      andConditions.push({
        $or: [{ fees: feeCond }, { fees: { $exists: false } }, { fees: null }],
      });
    } else {
      andConditions.push({ fees: feeCond });
    }
  }

  if (search && search.trim()) {
    const cleaned = search.trim().replace(/^dr\.?\s+/i, '').trim();
    if (cleaned) {
      const tokens = cleaned.split(/\s+/).filter(Boolean);
      for (const token of tokens) {
        const tokenRegex = new RegExp(escapeRegex(token), 'i');
        andConditions.push({
          $or: [
            { firstname: tokenRegex },
            { lastname: tokenRegex },
            { doctorDepartment: tokenRegex },
            { specialization: tokenRegex },
            { qualification: tokenRegex },
          ],
        });
      }
    }
  }

  return andConditions.length === 1 ? andConditions[0] : { $and: andConditions };
};

class UserController {
  getAllDoctors = async (req, res, next) => {
    try {
      const { sort, page, limit } = req.query;
      const filter = buildDoctorFilter(req.query, Boolean(req.user?.isAdmin));

      let sortOption = { experienceYears: -1, createdAt: -1, _id: 1 };
      if (sort === 'experience_asc') sortOption = { experienceYears: 1, _id: 1 };
      else if (sort === 'experience_desc') sortOption = { experienceYears: -1, _id: 1 };
      else if (sort === 'fee_asc') sortOption = { fees: 1, _id: 1 };
      else if (sort === 'fee_desc') sortOption = { fees: -1, _id: 1 };
      else if (sort === 'rating_desc') sortOption = { rating: -1, _id: 1 };

      // Preserve backward compatibility when no pagination query params are supplied
      if (!page && !limit) {
        const doctors = await UserModel.find(filter)
          .select(PUBLIC_DOCTOR_FIELDS)
          .sort(sortOption);

        return res.status(200).json({
          success: true,
          data: doctors,
          meta: {
            total: doctors.length,
            page: 1,
            limit: doctors.length,
            totalPages: 1,
          },
          message: 'Doctors fetched successfully!',
        });
      }

      const pagination = parsePagination(req.query, 9, 50);
      const [doctors, total] = await Promise.all([
        UserModel.find(filter)
          .select(PUBLIC_DOCTOR_FIELDS)
          .sort(sortOption)
          .skip(pagination.skip)
          .limit(pagination.limit),
        UserModel.countDocuments(filter),
      ]);

      return res.status(200).json({
        success: true,
        data: doctors,
        meta: {
          total,
          page: pagination.page,
          limit: pagination.limit,
          totalPages: Math.max(1, Math.ceil(total / pagination.limit)),
        },
        message: 'Doctors fetched successfully!',
      });
    } catch (error) {
      return next(error);
    }
  };

  getDoctorById = async (req, res, next) => {
    try {
      const { id } = req.params;
      const doctor = await UserModel.findOne({ _id: id, role: 'doctor', isActive: { $ne: false } }).select(
        PUBLIC_DOCTOR_FIELDS
      );

      if (!doctor) {
        return res.status(404).json({
          success: false,
          error: 'Doctor not found!',
          message: 'Doctor not found!',
        });
      }

      const schedule = await DoctorSchedule.findOne({ doctorId: doctor._id });

      return res.status(200).json({
        success: true,
        data: {
          ...doctor.toObject(),
          schedule: schedule || {
            workingDays: [1, 2, 3, 4, 5, 6],
            startTime: '09:00',
            endTime: '17:00',
            slotDurationMinutes: 30,
          },
        },
        message: 'Doctor fetched successfully!',
      });
    } catch (error) {
      return next(error);
    }
  };

  getDoctorAvailability = async (req, res, next) => {
    try {
      const { id } = req.params;
      const { date, excludeAppointmentId } = req.query;

      if (!date) {
        return res.status(400).json({
          success: false,
          error: 'Date query parameter (YYYY-MM-DD) is required.',
          message: 'Date query parameter (YYYY-MM-DD) is required.',
        });
      }

      const result = await AvailabilityService.getDoctorAvailableSlots(
        id,
        date,
        excludeAppointmentId
      );

      return res.status(200).json({
        success: true,
        data: result,
        message: 'Availability fetched successfully.',
      });
    } catch (error) {
      return next(error);
    }
  };

  getUserDetails = async (req, res, next) => {
    try {
      const { id } = req.params;
      const user = await UserModel.findById(id).select('-password -resetPasswordToken -resetPasswordExpires');

      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found!',
          message: 'User not found!',
        });
      }

      // Public doctor profile lookups remain accessible; patient/admin records require self or admin auth
      if (user.role === 'doctor') {
        return res.status(200).json({
          success: true,
          data: sanitizeUser(user),
          message: 'Doctor fetched successfully!',
        });
      }

      if (!req.user || (req.user.id !== id && !req.user.isAdmin)) {
        return res.status(401).json({
          success: false,
          error: 'Unauthorized to view this user profile.',
          message: 'Unauthorized to view this user profile.',
        });
      }

      return res.status(200).json({
        success: true,
        data: sanitizeUser(user),
        message: 'User fetched successfully!',
      });
    } catch (error) {
      return next(error);
    }
  };

  addAdmin = async (req, res, next) => {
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

      const normalizedEmail = String(user.email).toLowerCase().trim();
      const existingUser = await UserModel.findOne({ email: normalizedEmail });
      if (existingUser) {
        return res.status(409).json({
          success: false,
          error: 'User already exists!',
        });
      }

      const hash = bcrypt.hashSync(user.password, bcrypt.genSaltSync(10));
      const newUser = await UserModel.create({
        ...user,
        email: normalizedEmail,
        phone: String(user.phone),
        password: hash,
        role: 'subadmin',
      });

      const { generate: generateReferralCode } = await import('referral-codes');
      const reference = generateReferralCode({
        length: 8,
        count: 1,
        charset: '0123456789',
      });

      if (config.mail.user && config.mail.pass) {
        transporter
          .sendMail({
            from: config.mail.user,
            to: newUser.email,
            subject: 'ZeeCare Medico Admin Panel Access',
            html: `<h2>ZeeCare Medico Admin Panel Access</h2>
              <p>Hello ${newUser.firstname} ${newUser.lastname},</p>
              <p>You have been added as a sub-administrator.</p>
              <p>Reference code: <strong>${reference[0]}</strong></p>`,
          })
          .catch((e) => console.error('Admin mail error:', e.message));
      }

      const updatedUser = await UserModel.findByIdAndUpdate(
        newUser._id,
        { reference: reference[0] },
        { new: true }
      );

      return res.status(201).json({
        success: true,
        data: sanitizeUser(updatedUser),
        message: 'Admin added successfully!',
      });
    } catch (error) {
      return next(error);
    }
  };

  addNewDoctor = async (req, res, next) => {
    try {
      const user = req.body;
      assertRequiredFields(user, [
        'firstname',
        'lastname',
        'email',
        'phone',
        'gender',
        'dob',
        'nic',
        'doctorDepartment',
      ]);
      assertEmail(user.email);
      assertValidDate(user.dob, 'date of birth');

      if (!req.files || Object.keys(req.files).length === 0 || !req.files.docAvtar) {
        return res.status(400).json({
          success: false,
          error: 'Doctor avatar is required!',
        });
      }

      const { docAvtar } = req.files;
      const validFormats = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
      if (!validFormats.includes(docAvtar.mimetype)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid file format',
        });
      }

      const normalizedEmail = String(user.email).toLowerCase().trim();
      const existingUser = await UserModel.findOne({ email: normalizedEmail });
      if (existingUser) {
        return res.status(409).json({
          success: false,
          error: 'Doctor already exists!',
        });
      }

      const hash = bcrypt.hashSync('random#1234', bcrypt.genSaltSync(10));
      const cloudinaryResponse = await cloudinary.uploader.upload(docAvtar.tempFilePath);
      if (!cloudinaryResponse || cloudinaryResponse.error) {
        return res.status(500).json({
          success: false,
          message: 'Image upload failed',
        });
      }

      const newUser = await UserModel.create({
        ...user,
        email: normalizedEmail,
        phone: String(user.phone),
        password: hash,
        doctorDepartment: String(user.doctorDepartment).toLowerCase().trim(),
        doctorAvtar: {
          public_id: cloudinaryResponse.public_id,
          url: cloudinaryResponse.secure_url,
        },
        role: 'doctor',
        isActive: true,
        isPublic: true,
        isAvailable: true,
      });

      // Ensure default schedule exists for newly added doctor
      await DoctorSchedule.create({ doctorId: newUser._id }).catch(() => {});

      return res.status(201).json({
        success: true,
        data: sanitizeUser(newUser),
        message: 'Doctor added successfully!',
      });
    } catch (error) {
      return next(error);
    }
  };

  updateUser = async (req, res, next) => {
    try {
      const incoming = req.body.data || req.body;
      const userId = req.params.id;

      // Whitelist updatable profile fields to prevent privilege escalation (role, password, etc.)
      const allowedFields = [
        'firstname',
        'lastname',
        'phone',
        'nic',
        'dob',
        'gender',
        'address',
        'bloodGroup',
        'emergencyContact',
        'notificationPreferences',
      ];
      const updates = {};
      for (const key of allowedFields) {
        if (incoming[key] !== undefined) {
          updates[key] = incoming[key];
        }
      }

      if (updates.dob) {
        assertValidDate(updates.dob, 'date of birth');
      }

      const updatedUser = await UserModel.findByIdAndUpdate(userId, updates, {
        new: true,
        runValidators: true,
      });

      if (!updatedUser) {
        return res.status(404).json({
          success: false,
          error: 'User not found!',
          message: 'User not found!',
        });
      }

      return res.status(200).json({
        success: true,
        message: 'Profile updated successfully!',
        data: sanitizeUser(updatedUser),
      });
    } catch (error) {
      return next(error);
    }
  };

  updatePassword = async (req, res, next) => {
    try {
      const userId = req.user?.id || req.body.userId;
      const password = req.body.password || {};

      if (!password.old || !password.new) {
        return res.status(400).json({
          success: false,
          error: 'Current and new passwords are required.',
        });
      }

      assertPasswordStrength(password.new);

      const user = await UserModel.findById(userId);
      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found!',
        });
      }

      const isPassword = bcrypt.compareSync(password.old, user.password || '');
      if (!isPassword) {
        return res.status(400).json({
          success: false,
          error: 'Current password is incorrect!',
        });
      }

      const hash = bcrypt.hashSync(password.new, bcrypt.genSaltSync(10));
      await UserModel.findByIdAndUpdate(userId, { password: hash });

      return res.status(200).json({
        success: true,
        message: 'Password updated successfully!',
      });
    } catch (error) {
      return next(error);
    }
  };

  updateProfilePicture = async (req, res, next) => {
    try {
      const userId = req.params.id;
      if (!req.files || Object.keys(req.files).length === 0 || !req.files.file) {
        return res.status(400).json({
          success: false,
          error: 'Profile picture is required!',
        });
      }

      const profilePic = req.files.file;
      const validFormats = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
      if (!validFormats.includes(profilePic.mimetype)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid file format',
        });
      }

      const cloudinaryResponse = await cloudinary.uploader.upload(profilePic.tempFilePath);
      if (!cloudinaryResponse || cloudinaryResponse.error) {
        return res.status(500).json({
          success: false,
          message: 'Image upload failed',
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

      return res.status(200).json({
        success: true,
        message: 'Profile picture updated successfully',
        data: sanitizeUser(updatedUser),
      });
    } catch (error) {
      return next(error);
    }
  };
}

const userController = new UserController();
userController.buildDoctorFilter = buildDoctorFilter;

module.exports = userController;
