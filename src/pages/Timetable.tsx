import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar as CalendarIcon, Clock, Plus } from 'lucide-react';

export default function Timetable() {
  const { user, token } = useAuth();
  const [schedule, setSchedule] = useState<any[]>([]);
  
  // Form state for admin
  const [day, setDay] = useState('Monday');
  const [time, setTime] = useState('');
  const [subject, setSubject] = useState('');
  const [room, setRoom] = useState('');

  const fetchTimetable = () => {
    fetch('/api/academic/timetable', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setSchedule(data))
    .catch(console.error);
  };

  useEffect(() => {
    fetchTimetable();
  }, [token]);

  const handleAddClass = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/academic/timetable', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ day, time, subject, room })
    });
    setTime('');
    setSubject('');
    setRoom('');
    fetchTimetable();
  };

  // Group schedule by day
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const groupedSchedule = days.map(d => ({
    day: d,
    classes: schedule.filter(s => s.day === d).sort((a, b) => a.time.localeCompare(b.time))
  }));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Weekly Timetable</h1>

      {user?.role === 'admin' && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold mb-4">Add Class to Timetable</h2>
          <form onSubmit={handleAddClass} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Day</label>
              <select 
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={day}
                onChange={e => setDay(e.target.value)}
              >
                {days.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time (e.g., 09:00 AM)</label>
              <input 
                type="text" 
                placeholder="09:00 AM"
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={time}
                onChange={e => setTime(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <input 
                type="text" 
                placeholder="Subject Name"
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={subject}
                onChange={e => setSubject(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Room</label>
              <input 
                type="text" 
                placeholder="Room No."
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                value={room}
                onChange={e => setRoom(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors h-[42px]">
              <Plus className="w-4 h-4" /> Add
            </button>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {groupedSchedule.map((dayGroup, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-3 bg-gray-50 border-b border-gray-200 flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-blue-600" />
              <h2 className="font-semibold text-gray-900">{dayGroup.day}</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {dayGroup.classes.length > 0 ? (
                dayGroup.classes.map((cls: any, j: number) => (
                  <div key={j} className="p-4 px-6 flex items-center gap-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-2 text-gray-500 w-32">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm font-medium">{cls.time}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{cls.subject}</p>
                      <p className="text-sm text-gray-500">{cls.room}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 px-6 text-gray-500 text-sm">No classes scheduled.</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
