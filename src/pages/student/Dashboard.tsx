import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { BookOpen, Calendar, Clock, Award, Bell, AlertCircle } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export default function StudentDashboard() {
  const { user, token } = useAuth();
  const [complaint, setComplaint] = useState('');
  const [category, setCategory] = useState('maintenance');
  const [submitting, setSubmitting] = useState(false);

  const submitComplaint = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/services/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ category, description: complaint })
      });
      setComplaint('');
      alert('Complaint submitted successfully!');
    } catch (err) {
      alert('Failed to submit complaint');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}</h1>
          <p className="text-gray-500">{user?.course} • Semester 4</p>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 flex items-center gap-4">
          <div className="bg-blue-50 p-2 rounded-md">
            <QRCodeSVG value={`student:${user?.id}`} size={64} />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Digital ID</p>
            <p className="text-sm font-bold text-gray-900">{user?.id}</p>
            <p className="text-xs text-green-600 font-medium mt-1">● Active</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BookOpen} label="Enrolled Courses" value="6" color="bg-blue-500" />
        <StatCard icon={Award} label="Current CGPA" value="8.4" color="bg-green-500" />
        <StatCard icon={Clock} label="Overall Attendance" value="85%" color="bg-purple-500" />
        <StatCard icon={Calendar} label="Upcoming Deadlines" value="2" color="bg-orange-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">Today's Schedule</h2>
            <button className="text-sm text-blue-600 font-medium hover:text-blue-700">View Full</button>
          </div>
          <div className="divide-y divide-gray-100">
            <ScheduleItem time="09:00 AM" course="Data Structures" room="Room 302" type="Lecture" />
            <ScheduleItem time="11:00 AM" course="Web Development" room="Lab 4" type="Practical" />
            <ScheduleItem time="02:00 PM" course="Database Systems" room="Room 105" type="Lecture" />
          </div>
        </div>

        {/* Recent Announcements & Complaints */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Bell className="h-5 w-5 text-gray-400" />
                Announcements
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <AnnouncementItem 
                title="Mid-term Exams Scheduled" 
                date="2 hours ago" 
                urgent 
              />
              <AnnouncementItem 
                title="Library closed for maintenance" 
                date="Yesterday" 
              />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-gray-400" />
                File a Complaint
              </h2>
            </div>
            <div className="p-6">
              <form onSubmit={submitComplaint} className="space-y-3">
                <select 
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="maintenance">Maintenance</option>
                  <option value="hostel">Hostel</option>
                  <option value="academic">Academic</option>
                  <option value="other">Other</option>
                </select>
                <textarea 
                  className="w-full p-2 border border-gray-300 rounded-lg text-sm h-20"
                  placeholder="Describe your issue..."
                  value={complaint}
                  onChange={(e) => setComplaint(e.target.value)}
                  required
                />
                <button 
                  type="submit" 
                  disabled={submitting}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-70"
                >
                  {submitting ? 'Submitting...' : 'Submit Complaint'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: any) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex items-center gap-4">
      <div className={`${color} p-3 rounded-lg text-white`}>
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}

function ScheduleItem({ time, course, room, type }: any) {
  return (
    <div className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
      <div className="flex items-center gap-4">
        <div className="w-20 text-sm font-medium text-gray-500">{time}</div>
        <div>
          <p className="text-sm font-bold text-gray-900">{course}</p>
          <p className="text-xs text-gray-500">{room}</p>
        </div>
      </div>
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
        type === 'Lecture' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
      }`}>
        {type}
      </span>
    </div>
  );
}

function AnnouncementItem({ title, date, urgent }: any) {
  return (
    <div className="border-l-2 border-transparent hover:border-blue-500 pl-3 transition-colors">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-gray-900 leading-snug">{title}</p>
        {urgent && <span className="flex-shrink-0 w-2 h-2 rounded-full bg-red-500 mt-1.5" />}
      </div>
      <p className="text-xs text-gray-500 mt-1">{date}</p>
    </div>
  );
}
