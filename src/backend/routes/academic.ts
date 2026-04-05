import express from 'express';
import { authenticateToken, authorizeRole, AuthRequest } from '../middleware/auth.js';
import { courses, attendance, assignments, submissions, users, timetable, notifications, materials } from '../db/mockData.js';

const router = express.Router();

// Get courses for a student or faculty
router.get('/courses', authenticateToken, (req: AuthRequest, res) => {
  const user = req.user;
  if (user.role === 'faculty') {
    res.json(courses.filter(c => c.facultyId === user.id));
  } else {
    // Mock: return all courses for student
    res.json(courses);
  }
});

// Get materials
router.get('/materials', authenticateToken, (req: AuthRequest, res) => {
  res.json(materials);
});

// Add material
router.post('/materials', authenticateToken, (req: AuthRequest, res) => {
  const { courseId, title, type, url } = req.body;
  const newMaterial = {
    id: `m${materials.length + 1}`,
    courseId,
    title,
    type,
    url,
    uploadedBy: req.user?.id || '1',
    date: new Date().toISOString().split('T')[0]
  };
  materials.push(newMaterial);
  res.status(201).json(newMaterial);
});

// Get students list for faculty
router.get('/students', authenticateToken, (req: AuthRequest, res) => {
  res.json(users.filter(u => u.role === 'student').map(u => ({ id: u.id, name: u.name, email: u.email })));
});

// Get attendance
router.get('/attendance', authenticateToken, (req: AuthRequest, res) => {
  const user = req.user;
  if (user.role === 'student') {
    res.json(attendance.filter(a => a.studentId === user.id));
  } else {
    res.json(attendance);
  }
});

// Mark attendance (Faculty only)
router.post('/attendance', authenticateToken, authorizeRole(['faculty']), (req: AuthRequest, res) => {
  const { studentId, courseId, date, status } = req.body;
  const newRecord = {
    id: `a${attendance.length + 1}`,
    studentId,
    courseId,
    date,
    status
  };
  attendance.push(newRecord);

  // Generate a personal notification if absent or late
  if (status === 'absent' || status === 'late') {
    const course = courses.find(c => c.id === courseId);
    notifications.unshift({
      id: `n${notifications.length + 1}`,
      userId: studentId,
      title: `Attendance Alert: ${status.charAt(0).toUpperCase() + status.slice(1)}`,
      message: `You were marked ${status} for ${course?.name || courseId} on ${date}.`,
      date: new Date().toISOString().split('T')[0],
      read: false,
      type: 'attendance'
    });
  }

  res.status(201).json(newRecord);
});

// Get timetable
router.get('/timetable', authenticateToken, (req: AuthRequest, res) => {
  res.json(timetable);
});

// Add timetable entry (Admin only)
router.post('/timetable', authenticateToken, authorizeRole(['admin']), (req: AuthRequest, res) => {
  const { day, time, subject, room } = req.body;
  const newEntry = {
    id: `t${timetable.length + 1}`,
    day,
    time,
    subject,
    room
  };
  timetable.push(newEntry);
  res.status(201).json(newEntry);
});

// Get assignments
router.get('/assignments', authenticateToken, (req: AuthRequest, res) => {
  res.json(assignments);
});

// Submit assignment
router.post('/assignments/:id/submit', authenticateToken, authorizeRole(['student']), (req: AuthRequest, res) => {
  const { fileUrl } = req.body;
  const newSubmission = {
    id: `sub${submissions.length + 1}`,
    assignmentId: req.params.id,
    studentId: req.user.id,
    fileUrl,
    submittedAt: new Date().toISOString(),
    grade: null
  };
  submissions.push(newSubmission);
  res.status(201).json(newSubmission);
});

export default router;
