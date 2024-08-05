require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');


//App config
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(cors());

//Database connection
mongoose
  .connect(process.env.MongoURI, { dbName: 'HMS' })
  .then(() => {
    console.log('Connected to database!');
  })
  .catch((error) => {
    console.log('Error while connecting to database', error);
  });

//App server
app.listen(process.env.PORT, () => {
  console.log(`Server listening on port ${process.env.PORT}`);
});

app.get('/health_check', (req, res) => {
  res.send({ success: true });
});

const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

//API routes
const messageRouter = require('./routes/message.route');
const authRouter = require('./routes/auth.route');
const userRouter = require('./routes/user.route');
const appointmentRouter = require('./routes/appointment.route');

app.use('/api/messages', messageRouter);
app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);
app.use('/api/appointments', appointmentRouter);
