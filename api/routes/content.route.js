const express = require('express');
const contentController = require('../controllers/contentController');
const { createRateLimiter } = require('../middleware/rateLimit.middleware');

const router = express.Router();

const newsletterLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: 'Too many subscription requests. Please try again later.',
});

router.get('/settings', contentController.getHospitalSettings);
router.get('/departments', contentController.getDepartments);
router.get('/departments/:slug', contentController.getDepartmentBySlug);
router.get('/services', contentController.getServices);
router.get('/services/:slug', contentController.getServiceBySlug);
router.get('/testimonials', contentController.getTestimonials);
router.get('/articles', contentController.getArticles);
router.get('/articles/:slug', contentController.getArticleBySlug);
router.get('/faqs', contentController.getFaqs);
router.get('/insurance-partners', contentController.getInsurancePartners);
router.post('/newsletter/subscribe', newsletterLimiter, contentController.subscribeNewsletter);
router.post('/newsletter/unsubscribe', contentController.unsubscribeNewsletter);
router.get('/newsletter/unsubscribe', contentController.unsubscribeNewsletter);

module.exports = router;
