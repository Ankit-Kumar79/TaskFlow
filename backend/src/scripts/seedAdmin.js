/**
 * Seed script: creates default admin user for first-time setup.
 * Run: node src/scripts/seedAdmin.js
 */
import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../models/User.js';
import { connectDB } from '../config/db.js';

const seedAdmin = async () => {
  await connectDB();

  const email = process.env.ADMIN_EMAIL || 'admin@taskflow.com';
  const password = process.env.ADMIN_PASSWORD || 'admin123';

  const exists = await User.findOne({ email });
  if (exists) {
    console.log('Admin user already exists:', email);
    process.exit(0);
  }

  await User.create({
    name: 'Admin',
    email,
    password,
    role: 'admin',
  });

  console.log('Admin created:', email);
  process.exit(0);
};

seedAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
