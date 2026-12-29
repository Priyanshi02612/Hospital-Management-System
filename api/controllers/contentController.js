const crypto = require('crypto');
const Department = require('../models/department.model');
const Service = require('../models/service.model');
const Testimonial = require('../models/testimonial.model');
const Article = require('../models/article.model');
const FAQ = require('../models/faq.model');
const InsurancePartner = require('../models/insurancePartner.model');
const NewsletterSubscriber = require('../models/newsletter.model');
const HospitalSettings = require('../models/hospitalSettings.model');
const UserModel = require('../models/user.model');
const AppointmentModel = require('../models/appointment.model');
const { assertEmail, parsePagination } = require('../validators');
const { escapeRegex } = require('../utils/sanitize');

class ContentController {
  getHospitalSettings = async (req, res, next) => {
    try {
      let settings = await HospitalSettings.findOne({ key: 'default' });
      if (!settings) {
        settings = await HospitalSettings.create({ key: 'default' });
      }

      const [activeDoctorsCount, departmentsCount, completedAppointmentsCount] = await Promise.all([
        UserModel.countDocuments({ role: 'doctor', isActive: { $ne: false }, isPublic: { $ne: false } }),
        Department.countDocuments({ isActive: true }),
        AppointmentModel.countDocuments({ status: { $in: ['completed', 'accepted', 'confirmed'] } }),
      ]);

      return res.status(200).json({
        success: true,
        data: {
          ...settings.toObject(),
          stats: {
            expertDoctors: activeDoctorsCount,
            departments: departmentsCount,
            appointmentsProcessed: completedAppointmentsCount,
            yearsOfExperience: settings.yearsOfExperience,
            patientsServedCount: settings.patientsServedCount,
          },
        },
      });
    } catch (error) {
      return next(error);
    }
  };

  getDepartments = async (req, res, next) => {
    try {
      const departments = await Department.find({ isActive: true }).sort({ displayOrder: 1, name: 1 });
      const doctorCounts = await UserModel.aggregate([
        { $match: { role: 'doctor', isActive: { $ne: false }, isPublic: { $ne: false } } },
        { $group: { _id: '$doctorDepartment', count: { $sum: 1 } } },
      ]);
      const countMap = new Map(doctorCounts.map((d) => [String(d._id || '').toLowerCase(), d.count]));

      const enriched = departments.map((dept) => ({
        ...dept.toObject(),
        doctorCount: countMap.get(dept.slug.toLowerCase()) || 0,
      }));

      return res.status(200).json({ success: true, data: enriched });
    } catch (error) {
      return next(error);
    }
  };

  getDepartmentBySlug = async (req, res, next) => {
    try {
      const slug = decodeURIComponent(req.params.slug).toLowerCase();
      const department = await Department.findOne({ slug, isActive: true });
      if (!department) {
        return res.status(404).json({ success: false, error: 'Department not found.' });
      }

      const [doctors, services] = await Promise.all([
        UserModel.find({
          role: 'doctor',
          doctorDepartment: slug,
          isActive: { $ne: false },
          isPublic: { $ne: false },
        }).select('_id firstname lastname doctorDepartment doctorAvtar fees qualification specialization experienceYears rating isAvailable'),
        Service.find({ departmentSlug: slug, isActive: true }).sort({ displayOrder: 1 }),
      ]);

      return res.status(200).json({
        success: true,
        data: {
          ...department.toObject(),
          doctors,
          services,
        },
      });
    } catch (error) {
      return next(error);
    }
  };

  getServices = async (req, res, next) => {
    try {
      const { department, search } = req.query;
      const filter = { isActive: true };
      if (department && department !== 'all') {
        filter.departmentSlug = department.toLowerCase();
      }
      if (search && search.trim()) {
        const regex = new RegExp(escapeRegex(search.trim()), 'i');
        filter.$or = [{ title: regex }, { shortDescription: regex }, { departmentName: regex }];
      }

      const services = await Service.find(filter).sort({ displayOrder: 1, title: 1 });
      return res.status(200).json({ success: true, data: services });
    } catch (error) {
      return next(error);
    }
  };

  getServiceBySlug = async (req, res, next) => {
    try {
      const service = await Service.findOne({ slug: req.params.slug.toLowerCase(), isActive: true });
      if (!service) {
        return res.status(404).json({ success: false, error: 'Service not found.' });
      }

      const relatedDoctors = await UserModel.find({
        role: 'doctor',
        doctorDepartment: service.departmentSlug,
        isActive: { $ne: false },
        isPublic: { $ne: false },
      })
        .select('_id firstname lastname doctorDepartment doctorAvtar fees qualification experienceYears rating isAvailable')
        .limit(4);

      return res.status(200).json({
        success: true,
        data: {
          ...service.toObject(),
          relatedDoctors,
        },
      });
    } catch (error) {
      return next(error);
    }
  };

  getTestimonials = async (req, res, next) => {
    try {
      const testimonials = await Testimonial.find({
        isApproved: true,
        hasPublishConsent: true,
      })
        .sort({ visitDate: -1, createdAt: -1 })
        .limit(12);

      const safeData = testimonials.map((t) => ({
        _id: t._id,
        patientDisplayName: t.patientDisplayName,
        avatarUrl: t.hasAvatarConsent ? t.avatarUrl : '',
        rating: t.rating,
        feedback: t.feedback,
        department: t.department,
        visitDate: t.visitDate,
      }));

      return res.status(200).json({ success: true, data: safeData });
    } catch (error) {
      return next(error);
    }
  };

  getArticles = async (req, res, next) => {
    try {
      const { category, search, page, limit } = req.query;
      const filter = { isPublished: true };
      if (category && category !== 'all') {
        filter.category = new RegExp(`^${escapeRegex(category.trim())}$`, 'i');
      }
      if (search && search.trim()) {
        const regex = new RegExp(escapeRegex(search.trim()), 'i');
        filter.$or = [{ title: regex }, { summary: regex }, { category: regex }, { tags: regex }];
      }

      const pagination = parsePagination({ page, limit }, 9, 30);
      const [articles, total] = await Promise.all([
        Article.find(filter)
          .sort({ publishedAt: -1 })
          .skip(pagination.skip)
          .limit(pagination.limit),
        Article.countDocuments(filter),
      ]);

      return res.status(200).json({
        success: true,
        data: articles,
        meta: {
          total,
          page: pagination.page,
          limit: pagination.limit,
          totalPages: Math.max(1, Math.ceil(total / pagination.limit)),
        },
      });
    } catch (error) {
      return next(error);
    }
  };

  getArticleBySlug = async (req, res, next) => {
    try {
      const article = await Article.findOne({ slug: req.params.slug.toLowerCase(), isPublished: true });
      if (!article) {
        return res.status(404).json({ success: false, error: 'Article not found.' });
      }

      const related = await Article.find({
        _id: { $ne: article._id },
        isPublished: true,
      })
        .sort({ publishedAt: -1 })
        .limit(3)
        .select('title slug category summary featuredImage publishedAt readTimeMinutes');

      return res.status(200).json({
        success: true,
        data: {
          ...article.toObject(),
          relatedArticles: related,
        },
      });
    } catch (error) {
      return next(error);
    }
  };

  getFaqs = async (req, res, next) => {
    try {
      const { category } = req.query;
      const filter = { isActive: true };
      if (category && category !== 'all') {
        filter.category = new RegExp(`^${escapeRegex(category.trim())}$`, 'i');
      }
      const faqs = await FAQ.find(filter).sort({ displayOrder: 1, createdAt: 1 });
      return res.status(200).json({ success: true, data: faqs });
    } catch (error) {
      return next(error);
    }
  };

  getInsurancePartners = async (req, res, next) => {
    try {
      const partners = await InsurancePartner.find({ isActive: true }).sort({ displayOrder: 1, name: 1 });
      return res.status(200).json({ success: true, data: partners });
    } catch (error) {
      return next(error);
    }
  };

  subscribeNewsletter = async (req, res, next) => {
    try {
      const { email, consentGiven = true } = req.body;
      assertEmail(email);

      if (!consentGiven) {
        return res.status(400).json({
          success: false,
          error: 'Please confirm subscription consent to proceed.',
        });
      }

      const normalizedEmail = String(email).toLowerCase().trim();
      const existing = await NewsletterSubscriber.findOne({ email: normalizedEmail });

      if (existing && existing.status === 'subscribed') {
        return res.status(409).json({
          success: false,
          error: 'This email address is already subscribed to our health updates.',
        });
      }

      const unsubscribeToken = crypto.randomBytes(24).toString('hex');

      if (existing) {
        existing.status = 'subscribed';
        existing.consentGiven = true;
        existing.subscribedAt = new Date();
        existing.unsubscribedAt = undefined;
        existing.unsubscribeToken = unsubscribeToken;
        await existing.save();

        return res.status(200).json({
          success: true,
          message: 'Welcome back! You have been resubscribed to ZeeCare health updates.',
          data: { email: existing.email, unsubscribeToken },
        });
      }

      const subscriber = await NewsletterSubscriber.create({
        email: normalizedEmail,
        status: 'subscribed',
        consentGiven: true,
        unsubscribeToken,
      });

      return res.status(201).json({
        success: true,
        message: 'Thank you for subscribing to ZeeCare health tips & updates.',
        data: { email: subscriber.email, unsubscribeToken },
      });
    } catch (error) {
      return next(error);
    }
  };

  unsubscribeNewsletter = async (req, res, next) => {
    try {
      const token = req.query.token || req.body.token;
      const email = req.query.email || req.body.email;

      let subscriber = null;
      if (token) {
        subscriber = await NewsletterSubscriber.findOne({ unsubscribeToken: token });
      } else if (email) {
        subscriber = await NewsletterSubscriber.findOne({ email: String(email).toLowerCase().trim() });
      }

      if (!subscriber) {
        return res.status(404).json({
          success: false,
          error: 'Subscription record not found.',
        });
      }

      subscriber.status = 'unsubscribed';
      subscriber.unsubscribedAt = new Date();
      await subscriber.save();

      return res.status(200).json({
        success: true,
        message: 'You have been unsubscribed from ZeeCare newsletter updates.',
      });
    } catch (error) {
      return next(error);
    }
  };
}

module.exports = new ContentController();
