import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Send, Bell } from 'lucide-react';

export default function Messages() {
  const { user, token } = useAuth();
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const fetchAnnouncements = () => {
    fetch('/api/communication/announcements', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setAnnouncements(data))
    .catch(console.error);
  };

  useEffect(() => {
    fetchAnnouncements();
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/communication/announcements', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ title, content })
    });
    setTitle('');
    setContent('');
    fetchAnnouncements();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Global Announcements</h1>

      {(user?.role === 'admin' || user?.role === 'faculty') && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold mb-4">Post New Announcement</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Announcement Title"
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />
            <textarea
              placeholder="Announcement Content"
              className="w-full p-2 border border-gray-300 rounded-lg h-24 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={content}
              onChange={e => setContent(e.target.value)}
              required
            />
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
              <Send className="w-4 h-4" /> Post Announcement
            </button>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {announcements.map((a: any) => (
          <div key={a.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <Bell className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold text-lg text-gray-900">{a.title}</h3>
            </div>
            <p className="text-gray-600">{a.content}</p>
            <p className="text-xs text-gray-400 mt-4">{a.date}</p>
          </div>
        ))}
        {announcements.length === 0 && (
          <div className="text-center text-gray-500 py-8">No announcements available.</div>
        )}
      </div>
    </div>
  );
}
