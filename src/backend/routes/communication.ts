import express from 'express';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';
import { announcements, notifications } from '../db/mockData.js';

const router = express.Router();

// Global Announcements
router.get('/announcements', authenticateToken, (req, res) => {
  res.json(announcements);
});

router.post('/announcements', authenticateToken, (req: AuthRequest, res) => {
  const newAnnouncement = {
    id: `an${announcements.length + 1}`,
    title: req.body.title,
    content: req.body.content,
    date: new Date().toISOString().split('T')[0],
    authorId: req.user?.id || '1',
    target: 'all'
  };
  announcements.unshift(newAnnouncement);
  res.status(201).json(newAnnouncement);
});

// Personal Notifications
router.get('/notifications', authenticateToken, (req: AuthRequest, res) => {
  const userNotifs = notifications.filter(n => n.userId === req.user?.id);
  res.json(userNotifs);
});

router.put('/notifications/:id/read', authenticateToken, (req: AuthRequest, res) => {
  const notif = notifications.find(n => n.id === req.params.id && n.userId === req.user?.id);
  if (notif) {
    notif.read = true;
    res.json(notif);
  } else {
    res.status(404).json({ error: 'Notification not found' });
  }
});

router.put('/notifications/read-all', authenticateToken, (req: AuthRequest, res) => {
  notifications.forEach(n => {
    if (n.userId === req.user?.id) {
      n.read = true;
    }
  });
  res.json({ success: true });
});

export default router;
