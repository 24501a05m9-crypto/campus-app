import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar as CalendarIcon, MapPin, Plus } from 'lucide-react';

export default function Events() {
  const { user, token } = useAuth();
  const [events, setEvents] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');

  const fetchEvents = () => {
    fetch('/api/services/events', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setEvents(data))
    .catch(console.error);
  };

  useEffect(() => {
    fetchEvents();
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/services/events', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ title, date, location, description })
    });
    setTitle('');
    setDate('');
    setLocation('');
    setDescription('');
    fetchEvents();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Campus Events</h1>

      {user?.role === 'admin' && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-lg font-semibold mb-4">Create New Event</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Event Title"
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
              />
              <input
                type="date"
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={date}
                onChange={e => setDate(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Location"
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none md:col-span-2"
                value={location}
                onChange={e => setLocation(e.target.value)}
                required
              />
              <textarea
                placeholder="Event Description"
                className="w-full p-2 border border-gray-300 rounded-lg h-24 focus:ring-2 focus:ring-blue-500 focus:outline-none md:col-span-2"
                value={description}
                onChange={e => setDescription(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
              <Plus className="w-4 h-4" /> Add Event
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((ev: any) => (
          <div key={ev.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
            <h3 className="font-bold text-xl text-gray-900 mb-2">{ev.title}</h3>
            <div className="space-y-2 mb-4 flex-1">
              <div className="flex items-center text-gray-600 text-sm">
                <CalendarIcon className="w-4 h-4 mr-2 text-blue-500" />
                {ev.date}
              </div>
              <div className="flex items-center text-gray-600 text-sm">
                <MapPin className="w-4 h-4 mr-2 text-red-500" />
                {ev.location}
              </div>
            </div>
            <p className="text-gray-600 text-sm border-t border-gray-100 pt-4">{ev.description}</p>
          </div>
        ))}
        {events.length === 0 && (
          <div className="col-span-full text-center text-gray-500 py-8">No upcoming events.</div>
        )}
      </div>
    </div>
  );
}
