const express = require('express');
const appointmentController = require('../controllers/appointmentController');
const ReceiptController = require('../controllers/ReceiptController');
const { verifyToken } = require('../middleware/auth.middleware');
const config = require('../config');
const stripe = require('stripe')(config.stripeSecretKey || 'sk_test_placeholder');

const router = express.Router();

router.post('/create-checkout-session', verifyToken, async (req, res, next) => {
  try {
    const fees = Number(req.body.fees);
    const appointmentId = req.body.appointmentId;

    if (!fees || fees <= 0 || !appointmentId) {
      return res.status(400).json({
        success: false,
        error: 'Valid consultation fees and appointment ID are required.',
      });
    }

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: 'inr',
            product_data: {
              name: 'Doctor Consultation Fees',
            },
            unit_amount: Math.round(fees * 100),
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${config.frontendUrl}/booking?success=true:${appointmentId}`,
      cancel_url: `${config.frontendUrl}/booking?canceled=true:${appointmentId}`,
    });

    return res.json({ id: session.id });
  } catch (error) {
    return next(error);
  }
});

router.put('/:id', verifyToken, appointmentController.updatePaymentStatus);
router.post('/send-mail', verifyToken, ReceiptController.generateReceipt);

module.exports = router;
