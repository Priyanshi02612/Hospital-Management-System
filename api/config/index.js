const dotenv = require('dotenv');
dotenv.config();

const config = {
  env: process.env.ENV || process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '4000', 10),
  mongoUri: process.env.MongoURI,
  dbName: process.env.DB_NAME || 'HMS',
  jwtSecret: process.env.JWT_SECRET_KEY || 'zeecare_dev_fallback_secret_change_in_prod',
  jwtExpiresIn: process.env.JWTExpires || '7d',
  frontendUrl:
    process.env.CLIENT_URL ||
    (process.env.ENV === 'production'
      ? 'https://zeecare-medico.netlify.app'
      : 'http://localhost:5173'),
  adminUrl:
    process.env.ADMIN_URL ||
    (process.env.ENV === 'production'
      ? 'https://zeecare-admin.netlify.app'
      : 'http://localhost:5174'),
  stripeSecretKey: process.env.STRIPE_SECRET_KEY,
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
  mail: {
    user: process.env.USER,
    pass: process.env.APP_PASSWORD,
    paymentUser: process.env.PAYMENT_USER,
    paymentPass: process.env.APP_PASSWORD_PAYMENT,
  },
};

module.exports = config;
