import { Router } from 'express';

export const inquiryRouter = Router();

const inquiries = [];

inquiryRouter.get('/', (req, res) => {
  res.json({ success: true, count: inquiries.length, data: inquiries });
});

inquiryRouter.post('/', (req, res) => {
  const { name, phone, subject, message } = req.body;
  if (!name || !phone) {
    return res.status(400).json({ success: false, message: 'Name and phone are required' });
  }

  const newInquiry = {
    id: `INQ-${500 + inquiries.length + 1}`,
    name,
    phone,
    subject: subject || 'General Inquiry',
    message: message || '',
    status: 'Unread',
    createdAt: new Date().toISOString(),
  };
  inquiries.unshift(newInquiry);
  res.status(201).json({ success: true, message: 'Inquiry received', data: newInquiry });
});
