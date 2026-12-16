import express from 'express';
import mongoose from 'mongoose';
import { Enquiry } from '../models/Enquiry.js';

const router = express.Router();
const memoryEnquiries = [];

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function sendEnquiryEmail({ name, email, phone, company, message }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { sent: false, reason: 'RESEND_API_KEY not configured' };
  }

  const toEmail = process.env.ENQUIRY_TO_EMAIL || 'brilliantbrainsteam@gmail.com';
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL || 'Krittik Pharma Website <onboarding@resend.dev>';

  const html = `
    <div style="font-family: Arial, sans-serif; color: #2e2622; max-width: 600px;">
      <h2 style="margin-bottom: 16px; color: #3c3028;">New Enquiry — Krittik Pharma</h2>
      <table style="border-collapse: collapse; width: 100%; font-size: 14px;">
        <tr><td style="padding: 8px 0; font-weight: bold; width: 110px;">Name:</td><td style="padding: 8px 0;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Email:</td><td style="padding: 8px 0;">${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Phone:</td><td style="padding: 8px 0;">${escapeHtml(phone || '—')}</td></tr>
        <tr><td style="padding: 8px 0; font-weight: bold;">Company:</td><td style="padding: 8px 0;">${escapeHtml(company || '—')}</td></tr>
      </table>
      <div style="margin-top: 16px; padding: 14px; background: #f7f4ed; border-radius: 6px;">
        <strong>Message:</strong>
        <p style="margin: 8px 0 0; white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>
    </div>
  `;

  const text = [
    'New Enquiry — Krittik Pharma',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || '—'}`,
    `Company: ${company || '—'}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: `New Enquiry from ${name}${company ? ` (${company})` : ''}`,
      html,
      text,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Resend API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  return { sent: true, emailId: data.id };
}

router.post('/', async (req, res) => {
  try {
    const { name, email, phone, company, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    let savedId = null;
    if (mongoose.connection.readyState === 1) {
      const saved = await Enquiry.create({ name, email, phone, company, message });
      savedId = saved._id;
    } else {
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
      savedId = fallback.id;
    }

    let emailResult = { sent: false };
    try {
      emailResult = await sendEnquiryEmail({ name, email, phone, company, message });
    } catch (mailErr) {
      console.error('Enquiry email warning:', mailErr.message);
      emailResult = { sent: false, reason: mailErr.message };
    }

    return res.status(201).json({
      ok: true,
      id: savedId,
      emailSent: emailResult.sent,
    });
  } catch (err) {
    console.error('Enquiry error:', err);
    return res.status(500).json({ error: 'Unable to submit enquiry right now.' });
  }
});

export default router;
