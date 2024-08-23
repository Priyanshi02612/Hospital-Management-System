const express = require('express');
const appointmentController = require('../controllers/appointmentController');
const ReceiptController = require('../controllers/ReceiptController');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const router = express.Router();

const Frontend_URL =
  process.env.ENV === 'production'
    ? 'https://zeecare-medico.netlify.app'
    : 'http://localhost:5173';

router.post('/create-checkout-session', async (req, res) => {
  try {
    const fees = req.body.fees;
    const appointmentId = req.body.appointmentId;

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: 'inr',
            product_data: {
              name: 'Doctor Consultation Fees',
            },
            unit_amount: fees * 100,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${Frontend_URL}/appointment?success=true:${appointmentId}`,
      cancel_url: `${Frontend_URL}/appointment?canceled=true:${appointmentId}`,
    });

    res.json({ id: session.id });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.put('/:id', appointmentController.updatePaymentStatus);

router.post('/send-mail', ReceiptController.generateReceipt);

module.exports = router;
