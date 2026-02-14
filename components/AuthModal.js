'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const API_BASE = 'http://localhost:5000/api/auth';

export default function AuthModal({ mode, setMode, close }) {
  const [step, setStep] = useState(mode === 'register' ? 'register' : 'login');
  const [form, setForm] = useState({
    email: '',
    username: '',
    identifier: '',
    password: '',
    otp: '',
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [timer, setTimer] = useState(0);

  const router = useRouter();

  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* ================= REGISTER ================= */
  const handleRegister = async () => {
    setLoading(true);
    setMessage('');

    const res = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: form.email,
        password: form.password,
        username: form.username, // ✅ NEW
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) return setMessage(data.message);

    setStep('verify-email');
    setTimer(60);
    setMessage('OTP sent to email');
  };

  /* ================= VERIFY OTP ================= */
  const handleVerifyEmailOtp = async () => {
    setLoading(true);
    setMessage('');

    const res = await fetch(`${API_BASE}/verify-email-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: form.email,
        otp: form.otp,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) return setMessage(data.message);

    setStep('login');
    setMode('login');
    setMessage('Email verified! Login now.');
  };

  /* ================= LOGIN ================= */
  const handleLogin = async () => {
    setLoading(true);
    setMessage('');

    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: form.identifier, // ✅ email OR username
        password: form.password,
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) return setMessage(data.message);

    localStorage.setItem('token', data.data.token);
    close();
    router.push('/chat');
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={close}
      />

      <div className="relative w-full max-w-md rounded-2xl bg-slate-900 p-8 text-white border border-slate-700">
        <h2 className="text-2xl font-bold mb-2">
          {step === 'login' && 'Welcome Back'}
          {step === 'register' && 'Create Account'}
          {step === 'verify-email' && 'Verify Email'}
        </h2>

        <p className="text-sm text-slate-400 mb-6">
          {step === 'verify-email'
            ? 'Enter OTP sent to your email'
            : 'Vaartlaap secure authentication'}
        </p>

        {/* REGISTER FIELDS */}
        {step === 'register' && (
          <>
            <input
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              className="w-full mb-3 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700"
            />

            <input
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="w-full mb-3 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700"
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full mb-3 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700"
            />
          </>
        )}

        {/* LOGIN FIELDS */}
        {step === 'login' && (
          <>
            <input
              name="identifier"
              placeholder="Email or Username"
              value={form.identifier}
              onChange={handleChange}
              className="w-full mb-3 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700"
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full mb-3 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700"
            />
          </>
        )}

        {/* OTP */}
        {step === 'verify-email' && (
          <input
            name="otp"
            placeholder="Enter OTP"
            value={form.otp}
            onChange={handleChange}
            className="w-full mb-3 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700"
          />
        )}

        {message && (
          <p className="text-sm text-red-400 mb-3">{message}</p>
        )}

        <button
          disabled={loading}
          onClick={
            step === 'login'
              ? handleLogin
              : step === 'register'
              ? handleRegister
              : handleVerifyEmailOtp
          }
          className="w-full bg-indigo-600 py-3 rounded-lg font-bold hover:bg-indigo-700 transition"
        >
          {loading
            ? 'Please wait...'
            : step === 'login'
            ? 'Login'
            : step === 'register'
            ? 'Register'
            : 'Verify OTP'}
        </button>
      </div>
    </div>
  );
}
