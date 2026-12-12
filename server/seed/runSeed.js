import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { ensureSeeded } from './seedDb.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/krittik_pharma';

async function run() {
  await mongoose.connect(MONGODB_URI);
  await ensureSeeded(true);
  console.log('Database seeded successfully.');
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
