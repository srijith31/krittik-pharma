import express from 'express';
import mongoose from 'mongoose';
import { Enquiry } from '../models/Enquiry.js';

const router = express.Router();
const memoryEnquiries = [];

router.post('/', async (req, res) => {
  try {
    const { name, email, phone, company, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    if (mongoose.connection.readyState === 1) {
      const saved = await Enquiry.create({ name, email, phone, company, message });
      return res.status(201).json({ ok: true, id: saved._id });
    }

    const fallback = {
      id: `local-${Date.now()}`,
      name,
      email,
      phone: phone || '',
      company: company || '',
      message,
      createdAt: new Date().toISOString(),
    };
    memoryEnquiries.push(fallback);
    return res.status(201).json({ ok: true, id: fallback.id });
  } catch (err) {
    console.error('Enquiry error:', err);
    return res.status(500).json({ error: 'Unable to submit enquiry right now.' });
  }
});

export default router;
