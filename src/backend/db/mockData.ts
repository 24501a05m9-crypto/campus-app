// Mock Database for CampusConnect

export const users = [
  { id: '1', name: 'Admin User', email: 'admin@campus.edu', password: 'password123', role: 'admin' },
  { id: '2', name: 'Dr. Smith', email: 'smith@campus.edu', password: 'password123', role: 'faculty', department: 'Computer Science' },
  { id: '3', name: 'John Doe', email: 'john@student.edu', password: 'password123', role: 'student', course: 'B.Tech CS', semester: 4 },
];

export const courses = [
  { id: 'c1', name: 'Data Structures', code: 'CS201', facultyId: '2', credits: 4 },
  { id: 'c2', name: 'Web Development', code: 'CS301', facultyId: '2', credits: 3 },
];

export const attendance = [
  { id: 'a1', studentId: '3', courseId: 'c1', date: '2026-04-01', status: 'present' },
  { id: 'a2', studentId: '3', courseId: 'c2', date: '2026-04-01', status: 'absent' },
];

export const assignments = [
  { id: 'as1', courseId: 'c1', title: 'Binary Trees Implementation', dueDate: '2026-04-10', description: 'Implement BST in C++' },
];

export const submissions = [
  { id: 'sub1', assignmentId: 'as1', studentId: '3', fileUrl: 'https://example.com/file.pdf', submittedAt: '2026-04-03', grade: null },
];

export const announcements = [
  { id: 'an1', title: 'Mid-term Exams Scheduled', content: 'Exams will begin from April 15th.', date: '2026-04-02', authorId: '1', target: 'all' },
];

export const complaints = [
  { id: 'comp1', studentId: '3', category: 'maintenance', description: 'AC not working in Room 302', status: 'pending', date: '2026-04-03' },
];

export const events = [
  { id: 'ev1', title: 'Tech Symposium 2026', date: '2026-05-10', location: 'Main Auditorium', description: 'Annual tech fest.' },
];

export const materials = [
  { id: 'm1', courseId: 'c1', title: 'Chapter 1 Notes', type: 'notes', url: '#', uploadedBy: '2', date: '2026-04-01' },
  { id: 'm2', courseId: 'c1', title: 'Course Syllabus', type: 'syllabus', url: '#', uploadedBy: '1', date: '2026-04-01' },
];

export const notifications = [
  { id: 'n1', userId: '3', title: 'Assignment Due Soon', message: 'Binary Trees Implementation is due tomorrow.', date: '2026-04-04', read: false, type: 'academic' },
  { id: 'n2', userId: '3', title: 'Library Book Overdue', message: 'Please return "Introduction to Algorithms" to the library.', date: '2026-04-03', read: true, type: 'library' },
  { id: 'n3', userId: '2', title: 'Schedule Update', message: 'Your 11:00 AM class has been moved to Room 405.', date: '2026-04-04', read: false, type: 'schedule' },
];

export const timetable = [
  { id: 't1', day: 'Monday', time: '09:00 AM', subject: 'Data Structures', room: 'Room 302' },
  { id: 't2', day: 'Monday', time: '11:00 AM', subject: 'Web Development', room: 'Lab 4' },
  { id: 't3', day: 'Tuesday', time: '10:00 AM', subject: 'Database Systems', room: 'Room 105' },
  { id: 't4', day: 'Wednesday', time: '09:00 AM', subject: 'Web Development', room: 'Lab 4' },
  { id: 't5', day: 'Thursday', time: '10:00 AM', subject: 'Operating Systems', room: 'Room 102' },
  { id: 't6', day: 'Friday', time: '09:00 AM', subject: 'Database Systems', room: 'Room 105' },
];
