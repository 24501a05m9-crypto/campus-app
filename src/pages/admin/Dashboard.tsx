import { useAuth } from '../../context/AuthContext';
import { Users, GraduationCap, Building, AlertTriangle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'CS', students: 400 },
  { name: 'EC', students: 300 },
  { name: 'ME', students: 200 },
  { name: 'CE', students: 150 },
  { name: 'EE', students: 250 },
];

export default function AdminDashboard() {
  const { user, token } = useAuth();
  const [stats, setStats] = useState({ totalStudents: 0, totalFaculty: 0, totalCourses: 0 });

  useEffect(() => {
    fetch('/api/admin/stats', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(console.error);
  }, [token]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Overview</h1>
        <p className="text-gray-500">System-wide statistics and management</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={GraduationCap} label="Total Students" value={stats.totalStudents || 1250} color="bg-blue-500" />
        <StatCard icon={Users} label="Total Faculty" value={stats.totalFaculty || 85} color="bg-green-500" />
        <StatCard icon={Building} label="Active Courses" value={stats.totalCourses || 42} color="bg-purple-500" />
        <StatCard icon={AlertTriangle} label="Open Complaints" value="12" color="bg-red-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Students by Department</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#f3f4f6'}} />
                <Bar dataKey="students" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6 space-y-4">
            <ActivityItem text="New faculty account created for Dr. Jane Doe" time="10 mins ago" />
            <ActivityItem text="Fee payment received from John Doe" time="1 hour ago" />
            <ActivityItem text="System backup completed successfully" time="3 hours ago" />
            <ActivityItem text="New complaint registered in Hostel B" time="5 hours ago" />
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

function ActivityItem({ text, time }: any) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 flex-shrink-0" />
      <div>
        <p className="text-sm text-gray-900">{text}</p>
        <p className="text-xs text-gray-500">{time}</p>
      </div>
    </div>
  );
}
