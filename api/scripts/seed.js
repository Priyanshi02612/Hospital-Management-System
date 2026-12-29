/**
 * Non-destructive development seed script.
 * Only populates reference collections when empty; never deletes or overwrites existing records.
 */
require('dotenv').config();
const mongoose = require('mongoose');
const config = require('../config');
const { ensureDefaultContent } = require('../services/seedDefaults');

async function runSeed() {
  await mongoose.connect(config.mongoUri, { dbName: config.dbName });
  console.log('Connected to MongoDB for seeding...');
  await ensureDefaultContent();
  console.log('Seed check complete (existing records preserved).');
  await mongoose.disconnect();
}

runSeed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
