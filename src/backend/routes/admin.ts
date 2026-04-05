import express from 'express';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';
import { users, courses } from '../db/mockData.js';

const router = express.Router();

router.use(authenticateToken, authorizeRole(['admin']));

router.get('/users', (req, res) => {
  res.json(users.map(u => ({ id: u.id, name: u.name, email: u.email, role: u.role })));
});

router.get('/stats', (req, res) => {
  res.json({
    totalStudents: users.filter(u => u.role === 'student').length,
    totalFaculty: users.filter(u => u.role === 'faculty').length,
    totalCourses: courses.length
  });
});

export default router;
