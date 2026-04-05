import React from 'react';
import { MapPin } from 'lucide-react';

export default function CampusMap() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Campus Map</h1>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 min-h-[600px] flex flex-col items-center justify-center bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        <MapPin className="w-16 h-16 text-blue-500 mb-4 z-10" />
        <h2 className="text-xl font-semibold text-gray-700 z-10">Interactive Map Coming Soon</h2>
        <p className="text-gray-500 z-10 mt-2">The 3D campus navigation feature is currently under development.</p>
        
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 z-10 w-full max-w-md">
          <div className="bg-white p-4 rounded-lg shadow border border-gray-100 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="font-medium text-gray-800">Main Block</span>
          </div>
          <div className="bg-white p-4 rounded-lg shadow border border-gray-100 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="font-medium text-gray-800">Library</span>
          </div>
          <div className="bg-white p-4 rounded-lg shadow border border-gray-100 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            <span className="font-medium text-gray-800">Hostel A</span>
          </div>
          <div className="bg-white p-4 rounded-lg shadow border border-gray-100 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span className="font-medium text-gray-800">Cafeteria</span>
          </div>
        </div>
      </div>
    </div>
  );
}
