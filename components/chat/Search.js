'use client';
import { useState } from 'react';

const API_BASE = 'http://localhost:5000/api';

export default function Search({ onSelectUser }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchUsers = async (value) => {
    setQuery(value);
    if (!value.trim()) {
      setResults([]);
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE}/users/search?q=${value}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) setResults(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 relative">
      <input
        value={query}
        onChange={(e) => searchUsers(e.target.value)}
        placeholder="Search users..."
        className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
      />

      {results.length > 0 && (
        <div className="absolute left-4 right-4 mt-2 bg-slate-900 border border-slate-800 rounded-lg shadow-2xl z-50 overflow-hidden">
          {results.map((user) => (
            <div
              key={user._id}
              onClick={() => {
                onSelectUser(user); // Triggers handleSelectUser in Layout
                setQuery('');
                setResults([]);
              }}
              className="p-3 border-b border-slate-800 hover:bg-slate-800 cursor-pointer"
            >
              <p className="font-medium text-sm">{user.username || user.email}</p>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}