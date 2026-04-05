import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { BookOpen, FileText, Video, Link as LinkIcon, Plus, Download } from 'lucide-react';

export default function Academics() {
  const { user, token } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [materials, setMaterials] = useState<any[]>([]);
  const [showUpload, setShowUpload] = useState<string | null>(null);
  
  // Form state
  const [title, setTitle] = useState('');
  const [type, setType] = useState('notes');
  const [url, setUrl] = useState('');

  const fetchData = () => {
    fetch('/api/academic/courses', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setCourses(data))
    .catch(console.error);

    fetch('/api/academic/materials', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setMaterials(data))
    .catch(console.error);
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  const handleUpload = async (e: React.FormEvent, courseId: string) => {
    e.preventDefault();
    await fetch('/api/academic/materials', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ courseId, title, type, url })
    });
    setTitle('');
    setType('notes');
    setUrl('');
    setShowUpload(null);
    fetchData();
  };

  const getIcon = (matType: string) => {
    switch (matType) {
      case 'syllabus': return <BookOpen className="w-4 h-4 text-purple-600" />;
      case 'video': return <Video className="w-4 h-4 text-red-600" />;
      default: return <FileText className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Academics & Course Materials</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((c: any) => (
          <div key={c.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">{c.name}</h3>
                <p className="text-sm text-gray-500">{c.code}</p>
              </div>
            </div>
            
            <div className="flex-1 mb-4">
              <h4 className="text-sm font-semibold text-gray-700 mb-2 border-b pb-1">Materials</h4>
              <ul className="space-y-2">
                {materials.filter(m => m.courseId === c.id).map(m => (
                  <li key={m.id} className="flex items-center justify-between text-sm p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      {getIcon(m.type)}
                      <span className="font-medium text-gray-800">{m.title}</span>
                      <span className="text-xs text-gray-500 capitalize">({m.type})</span>
                    </div>
                    <a href={m.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                      <Download className="w-4 h-4" />
                    </a>
                  </li>
                ))}
                {materials.filter(m => m.courseId === c.id).length === 0 && (
                  <li className="text-xs text-gray-500 italic">No materials uploaded yet.</li>
                )}
              </ul>
            </div>

            {showUpload === c.id ? (
              <form onSubmit={(e) => handleUpload(e, c.id)} className="space-y-3 border-t border-gray-100 pt-4">
                <input
                  type="text"
                  placeholder="Material Title"
                  className="w-full p-2 text-sm border border-gray-300 rounded-lg"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  required
                />
                <select
                  className="w-full p-2 text-sm border border-gray-300 rounded-lg"
                  value={type}
                  onChange={e => setType(e.target.value)}
                >
                  <option value="notes">Notes</option>
                  <option value="video">Video Link</option>
                  {(user?.role === 'admin' || user?.role === 'faculty') && (
                    <option value="syllabus">Syllabus</option>
                  )}
                </select>
                <input
                  type="url"
                  placeholder="Link URL"
                  className="w-full p-2 text-sm border border-gray-300 rounded-lg"
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  required
                />
                <div className="flex gap-2">
                  <button type="submit" className="flex-1 bg-blue-600 text-white text-sm py-2 rounded-lg hover:bg-blue-700">Upload</button>
                  <button type="button" onClick={() => setShowUpload(null)} className="flex-1 bg-gray-200 text-gray-800 text-sm py-2 rounded-lg hover:bg-gray-300">Cancel</button>
                </div>
              </form>
            ) : (
              <div className="flex justify-between items-center text-sm text-gray-600 border-t border-gray-100 pt-4">
                <span className="font-medium bg-gray-100 px-2 py-1 rounded">Credits: {c.credits}</span>
                <button 
                  onClick={() => setShowUpload(c.id)}
                  className="text-blue-600 font-medium hover:underline flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add Material
                </button>
              </div>
            )}
          </div>
        ))}
        {courses.length === 0 && (
          <div className="col-span-full text-center text-gray-500 py-8">No courses available.</div>
        )}
      </div>
    </div>
  );
}
