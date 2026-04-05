# CampusConnect - Smart Campus Management System

CampusConnect is a comprehensive, mobile-first full-stack application designed to unify the campus experience for students, faculty, and administrators.

## 🏗 Architecture

The application follows a modern Client-Server architecture:
- **Frontend**: React.js (Vite) with Tailwind CSS for responsive, mobile-first UI.
- **Backend**: Node.js with Express.js.
- **Authentication**: JWT (JSON Web Tokens) with Role-Based Access Control (RBAC).
- **Database**: Designed for MongoDB (Mongoose), currently using an in-memory mock store for the prototype.

### Directory Structure
```
/src
  /backend
    /db         # Mock database / Mongoose models
    /middleware # JWT and Role auth middleware
    /routes     # Express API routes
  /components   # Reusable React components
  /context      # React Context (Auth)
  /layouts      # Dashboard layouts
  /pages        # Role-based dashboards and views
```

## 🗄️ Database Schema (MongoDB Design)

### 1. Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  passwordHash: String,
  role: Enum['student', 'faculty', 'admin'],
  department: String, // Optional
  course: String,     // Optional
  semester: Number    // Optional
}
```

### 2. Courses Collection
```javascript
{
  _id: ObjectId,
  code: String,
  name: String,
  facultyId: ObjectId (ref: 'Users'),
  credits: Number,
  syllabusUrl: String
}
```

### 3. Attendance Collection
```javascript
{
  _id: ObjectId,
  studentId: ObjectId (ref: 'Users'),
  courseId: ObjectId (ref: 'Courses'),
  date: Date,
  status: Enum['present', 'absent', 'late']
}
```

### 4. Assignments Collection
```javascript
{
  _id: ObjectId,
  courseId: ObjectId (ref: 'Courses'),
  title: String,
  description: String,
  dueDate: Date,
  attachments: [String]
}
```

### 5. Complaints Collection
```javascript
{
  _id: ObjectId,
  studentId: ObjectId (ref: 'Users'),
  category: Enum['maintenance', 'hostel', 'academic', 'other'],
  description: String,
  status: Enum['pending', 'in-progress', 'resolved'],
  createdAt: Date
}
```

## 🔗 REST API Endpoints

### Auth APIs
- `POST /api/auth/login` - Authenticate user and return JWT.

### Academic APIs
- `GET /api/academic/courses` - Get courses for the logged-in user.
- `GET /api/academic/attendance` - Get attendance records.
- `GET /api/academic/assignments` - Get assignments.
- `POST /api/academic/assignments/:id/submit` - Submit an assignment.

### Admin APIs (Requires Admin Role)
- `GET /api/admin/users` - List all users.
- `GET /api/admin/stats` - Get system-wide statistics.

### Services APIs
- `GET /api/services/complaints` - List complaints.
- `POST /api/services/complaints` - Register a new complaint.
- `GET /api/services/events` - List campus events.

### Communication APIs
- `GET /api/communication/announcements` - Get global/department announcements.

## 🚀 Getting Started

1. Start the development server: `npm run dev`
2. The server runs on port 3000, serving both the API and the React frontend.
3. Access the app and login using one of the demo accounts provided on the login screen.
