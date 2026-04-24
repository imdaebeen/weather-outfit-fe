import { useState } from 'react';
import api from './api';

export default function Signup({ onDone }) {
  const [form, setForm] = useState({ email: '', password: '', location: '' });
  const [msg, setMsg] = useState('');
  const [isLogin, setIsLogin] = useState(false);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    try {
      if (!isLogin) {
        await api.post('/auth/signup', form);
      }
      const { data } = await api.post('/auth/login', { email: form.email, password: form.password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('location', data.location);
      onDone();
    } catch (err) {
      setMsg(err.response?.data || 'An error occurred');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={submit} className="bg-white p-8 rounded-2xl shadow-md w-80 space-y-4">
        <h2 className="text-xl font-bold text-center text-gray-800">
          {isLogin ? 'Login' : 'Sign Up'}
        </h2>
        <input name="email" type="email" placeholder="Email" value={form.email}
          onChange={handle} required
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
        <input name="password" type="password" placeholder="Password" value={form.password}
          onChange={handle} required
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
        {!isLogin && (
          <input name="location" type="text" placeholder="Location (e.g. Seoul)" value={form.location}
            onChange={handle} required
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400" />
        )}
        <button type="submit"
          className="w-full bg-blue-500 text-white rounded-lg py-2 text-sm font-medium hover:bg-blue-600 transition-colors">
          {isLogin ? 'Login' : 'Create Account'}
        </button>
        {msg && <p className="text-red-500 text-xs text-center">{msg}</p>}
        <p className="text-xs text-center text-gray-400 cursor-pointer hover:text-gray-600"
          onClick={() => { setIsLogin(!isLogin); setMsg(''); }}>
          {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Login'}
        </p>
      </form>
    </div>
  );
}
