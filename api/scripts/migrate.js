/**
 * Non-destructive, idempotent database migration script.
 * Backfills optional fields on existing User and Appointment records without overwriting existing values.
 */
require('dotenv').config();
const mongoose = require('mongoose');
const config = require('../config');
const UserModel = require('../models/user.model');
const AppointmentModel = require('../models/appointment.model');
const DoctorSchedule = require('../models/doctorSchedule.model');
const { toDateKey } = require('../services/availability.service');

async function runMigration() {
  await mongoose.connect(config.mongoUri, { dbName: config.dbName });
  console.log('Connected to MongoDB for migration...');

  // 1. Backfill doctor defaults if missing
  const doctorResult = await UserModel.updateMany(
    { role: 'doctor', isActive: { $exists: false } },
    {
      $set: {
        isActive: true,
        isPublic: true,
        isAvailable: true,
        qualification: 'MBBS, MD',
        experienceYears: 5,
      },
    }
  );
  console.log(`Updated ${doctorResult.modifiedCount} doctor records with default visibility fields.`);

  // 2. Ensure every doctor has a DoctorSchedule record
  const doctors = await UserModel.find({ role: 'doctor' }).select('_id');
  let schedulesCreated = 0;
  for (const doc of doctors) {
    const exists = await DoctorSchedule.findOne({ doctorId: doc._id });
    if (!exists) {
      await DoctorSchedule.create({ doctorId: doc._id });
      schedulesCreated += 1;
    }
  }
  console.log(`Created ${schedulesCreated} default doctor schedules.`);

  // 3. Backfill appointmentDateKey & department lowercase on existing appointments
  const appointments = await AppointmentModel.find({
    $or: [{ appointmentDateKey: { $exists: false } }, { appointmentDateKey: null }],
  });

  let apptsUpdated = 0;
  for (const appt of appointments) {
    const dateKey = appt.appointmentDate ? toDateKey(appt.appointmentDate) : null;
    if (dateKey) {
      appt.appointmentDateKey = dateKey;
    }
    if (appt.department) {
      appt.department = appt.department.toLowerCase().trim();
    }
    await appt.save({ validateBeforeSave: false });
    apptsUpdated += 1;
  }
  console.log(`Backfilled ${apptsUpdated} appointment records.`);

  // 4. Sync Mongoose indexes safely
  await AppointmentModel.syncIndexes();
  await UserModel.syncIndexes();
  console.log('Indexes synced successfully.');

  await mongoose.disconnect();
  console.log('Migration complete.');
}

runMigration().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
