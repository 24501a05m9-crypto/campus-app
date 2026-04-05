import express from 'express';
import { authenticateToken, authorizeRole, AuthRequest } from '../middleware/auth.js';
import { complaints, events } from '../db/mockData.js';

const router = express.Router();

router.get('/complaints', authenticateToken, (req: AuthRequest, res) => {
  if (req.user.role === 'admin') {
    res.json(complaints);
  } else {
    res.json(complaints.filter(c => c.studentId === req.user.id));
  }
});

router.post('/complaints', authenticateToken, (req: AuthRequest, res) => {
  const newComplaint = {
    id: `comp${complaints.length + 1}`,
    studentId: req.user.id,
    category: req.body.category,
    description: req.body.description,
    status: 'pending',
    date: new Date().toISOString()
  };
  complaints.push(newComplaint);
  res.status(201).json(newComplaint);
});

router.get('/events', authenticateToken, (req, res) => {
  res.json(events);
});

router.post('/events', authenticateToken, authorizeRole(['admin']), (req: AuthRequest, res) => {
  const { title, date, location, description } = req.body;
  const newEvent = {
    id: `ev${events.length + 1}`,
    title,
    date,
    location,
    description
  };
  events.push(newEvent);
  res.status(201).json(newEvent);
});

export default router;
