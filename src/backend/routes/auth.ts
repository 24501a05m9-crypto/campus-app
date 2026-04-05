import express from 'express';
import jwt from 'jsonwebtoken';
import { users } from '../db/mockData.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey-campusconnect';

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  // In a real app, use bcrypt.compare
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role, name: user.name },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
      course: user.course
    }
  });
});

export default router;
