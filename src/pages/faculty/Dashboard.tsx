import { useAuth } from '../../context/AuthContext';
import { Users, BookOpen, CheckSquare, MessageSquare } from 'lucide-react';

export default function FacultyDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.name}</h1>
        <p className="text-gray-500">Department of {user?.department}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={BookOpen} label="My Courses" value="2" color="bg-blue-500" />
        <StatCard icon={Users} label="Total Students" value="120" color="bg-green-500" />
        <StatCard icon={CheckSquare} label="Assignments to Grade" value="45" color="bg-orange-500" />
        <StatCard icon={MessageSquare} label="Unread Messages" value="5" color="bg-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-900">Today's Classes</h2>
          </div>
          <div className="p-6">
            <p className="text-gray-500 text-sm">You have 2 classes scheduled for today.</p>
            {/* Add class list here */}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
          </div>
          <div className="p-6 grid grid-cols-2 gap-4">
            <button className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-center">
              <CheckSquare className="h-6 w-6 mx-auto text-blue-600 mb-2" />
              <span className="text-sm font-medium text-gray-900">Mark Attendance</span>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-center">
              <BookOpen className="h-6 w-6 mx-auto text-blue-600 mb-2" />
              <span className="text-sm font-medium text-gray-900">Upload Material</span>
            </button>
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
