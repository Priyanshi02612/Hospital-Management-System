const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const fileUpload = require('express-fileupload');
const cloudinary = require('cloudinary');

const config = require('./config');
const { sanitizeRequest } = require('./utils/sanitize');
const { notFoundHandler, errorHandler } = require('./middleware/error.middleware');
const { ensureDefaultContent } = require('./services/seedDefaults');

const app = express();

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(cookieParser());
app.use(sanitizeRequest);

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: '/tmp/',
  })
);

cloudinary.v2.config({
  cloud_name: config.cloudinary.cloudName,
  api_key: config.cloudinary.apiKey,
  api_secret: config.cloudinary.apiSecret,
});

app.get('/health_check', (req, res) => {
  res.json({
    success: true,
    status: 'ok',
    dbState: mongoose.connection.readyState,
  });
});

// API routes
const messageRouter = require('./routes/message.route');
const authRouter = require('./routes/auth.route');
const userRouter = require('./routes/user.route');
const appointmentRouter = require('./routes/appointment.route');
const paymentRouter = require('./routes/payment.route');
const contentRouter = require('./routes/content.route');
const packageRouter = require('./routes/package.route');
const patientRouter = require('./routes/patient.route');

app.use('/api/messages', messageRouter);
app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);
app.use('/api/appointments', appointmentRouter);
app.use('/api/payments', paymentRouter);
app.use('/api/content', contentRouter);
app.use('/api/packages', packageRouter);
app.use('/api/patient', patientRouter);

app.use(notFoundHandler);
app.use(errorHandler);

if (require.main === module) {
  mongoose
    .connect(config.mongoUri, { dbName: config.dbName })
    .then(async () => {
      console.log('Connected to database!');
      await ensureDefaultContent();
    })
    .catch((error) => {
      console.log('Error while connecting to database', error);
    });

  app.listen(config.port, () => {
    console.log(`Server listening on port ${config.port}`);
  });
}

module.exports = app;
