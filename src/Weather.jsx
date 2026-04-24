import { useEffect, useState } from 'react';
import api from './api';

export default function Weather() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const location = localStorage.getItem('location');

  useEffect(() => {
    api.get(`/weather?location=${encodeURIComponent(location)}`)
      .then(r => setData(r.data))
      .catch(() => setError('Failed to load weather data.'));
  }, [location]);

  if (error) return (
    <div className="flex items-center justify-center h-screen text-red-400">{error}</div>
  );
  if (!data) return (
    <div className="flex items-center justify-center h-screen text-gray-400">Loading...</div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-80 text-center space-y-4">
        <h2 className="text-lg font-semibold text-gray-600">{data.location}</h2>
        <p className="text-6xl font-bold text-blue-500">{data.temp}°C</p>
        <div className="bg-indigo-50 rounded-xl p-4 text-sm text-gray-600">
          <p className="font-semibold mb-1 text-indigo-700">What to wear</p>
          <p>{data.advice}</p>
        </div>
        <button
          onClick={() => { localStorage.clear(); window.location.reload(); }}
          className="text-xs text-gray-400 hover:text-red-400 transition-colors">
          Logout
        </button>
      </div>
    </div>
  );
}
