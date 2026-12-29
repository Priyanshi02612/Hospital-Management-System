const crypto = require('crypto');
const HealthPackage = require('../models/healthPackage.model');
const PackageBooking = require('../models/packageBooking.model');
const HospitalSettings = require('../models/hospitalSettings.model');
const NotificationService = require('../services/notification.service');
const { assertEmail, assertRequiredFields, assertValidDate } = require('../validators');

class PackageController {
  getPackages = async (req, res, next) => {
    try {
      const packages = await HealthPackage.find({ isActive: true }).sort({ displayOrder: 1, price: 1 });
      return res.status(200).json({ success: true, data: packages });
    } catch (error) {
      return next(error);
    }
  };

  getPackageBySlug = async (req, res, next) => {
    try {
      const pkg = await HealthPackage.findOne({ slug: req.params.slug.toLowerCase(), isActive: true });
      if (!pkg) {
        return res.status(404).json({ success: false, error: 'Health package not found.' });
      }
      return res.status(200).json({ success: true, data: pkg });
    } catch (error) {
      return next(error);
    }
  };

  bookPackage = async (req, res, next) => {
    try {
      const { packageId, patientName, email, phone, preferredDate, preferredSlot, notes } = req.body;
      assertRequiredFields(req.body, ['packageId', 'patientName', 'email', 'phone', 'preferredDate']);
      assertEmail(email);
      const parsedDate = assertValidDate(preferredDate, 'preferred date');

      const todayStart = new Date();
      todayStart.setHours(0, 0, 0, 0);
      if (parsedDate < todayStart) {
        return res.status(400).json({
          success: false,
          error: 'Preferred date cannot be in the past.',
        });
      }

      const pkg = await HealthPackage.findOne({ _id: packageId, isActive: true });
      if (!pkg) {
        return res.status(404).json({ success: false, error: 'Selected health package is unavailable.' });
      }

      const settings = await HospitalSettings.findOne({ key: 'default' });
      const bookingCode = `PK-${Date.now().toString().slice(-4)}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

      const booking = await PackageBooking.create({
        bookingCode,
        patientId: req.user.id,
        packageId: pkg._id,
        packageName: pkg.name,
        price: pkg.price,
        currency: settings?.currency || 'INR',
        patientName,
        email: String(email).toLowerCase().trim(),
        phone: String(phone),
        preferredDate: parsedDate,
        preferredSlot: preferredSlot || '08:00 AM',
        status: 'confirmed',
        notes: notes || '',
      });

      await NotificationService.createNotification({
        userId: req.user.id,
        title: 'Health Package Booked',
        message: `Your ${pkg.name} booking (${bookingCode}) is confirmed for ${parsedDate.toISOString().split('T')[0]}.`,
        type: 'package',
        link: '/dashboard/packages',
        metadata: { bookingId: booking._id },
      });

      return res.status(201).json({
        success: true,
        message: 'Health package booked successfully!',
        data: booking,
      });
    } catch (error) {
      return next(error);
    }
  };

  getMyPackageBookings = async (req, res, next) => {
    try {
      const bookings = await PackageBooking.find({ patientId: req.user.id })
        .populate('packageId', 'name slug category duration fastingRequired reportDelivery')
        .sort({ createdAt: -1 });

      return res.status(200).json({ success: true, data: bookings });
    } catch (error) {
      return next(error);
    }
  };

  cancelPackageBooking = async (req, res, next) => {
    try {
      const booking = await PackageBooking.findById(req.params.id);
      if (!booking) {
        return res.status(404).json({ success: false, error: 'Package booking not found.' });
      }
      if (!req.user.isAdmin && booking.patientId.toString() !== req.user.id) {
        return res.status(403).json({ success: false, error: 'Unauthorized action.' });
      }
      if (booking.status === 'cancelled' || booking.status === 'completed') {
        return res.status(400).json({
          success: false,
          error: `Cannot cancel a booking that is ${booking.status}.`,
        });
      }

      booking.status = 'cancelled';
      booking.cancelledAt = new Date();
      booking.cancelReason = req.body.reason || 'Cancelled by patient';
      await booking.save();

      return res.status(200).json({
        success: true,
        message: 'Package booking cancelled successfully.',
        data: booking,
      });
    } catch (error) {
      return next(error);
    }
  };
}

module.exports = new PackageController();
