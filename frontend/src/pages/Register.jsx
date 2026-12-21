import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { userAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { setSessionFromOtp } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState('details'); // 'details' | 'otp'
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [otp, setOtp] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [devOtp, setDevOtp] = useState('');
  const [resendTimer, setResendTimer] = useState(0);

  useEffect(() => {
    if (resendTimer <= 0) return undefined;
    const id = setInterval(() => setResendTimer((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(id);
  }, [resendTimer]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSendOtp = async (e) => {
    if (e) e.preventDefault();
    setError('');
    setMessage('');
    setDevOtp('');

    if (form.name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await userAPI.sendSignupOtp({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
      });

      setMessage(res.message || 'Verification code sent to your email.');
      setResendTimer(res.data?.resendAfterSeconds || 30);
      if (res.data?.devOtp) setDevOtp(res.data.devOtp);
      setStep('otp');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send verification OTP.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!/^\d{6}$/.test(otp.trim())) {
      setError('Please enter the 6-digit OTP code sent to your email.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await userAPI.verifySignupOtp({
        email: form.email.trim(),
        otp: otp.trim(),
      });

      setSessionFromOtp(res.data.token, res.data.user);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid or expired OTP.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded border border-[#a6a6a6] bg-white px-3 py-2 text-sm text-[#0f1111] focus:border-[#007185] focus:ring-1 focus:ring-[#007185] outline-none';

  return (
    <div className="min-h-[75vh] bg-white flex flex-col items-center px-4 py-12">
      <div className="w-full max-w-[380px] border border-[#d5d9d9] rounded-lg p-6">
        <h1 className="text-2xl font-medium text-[#0f1111] mb-1">
          {step === 'details' ? 'Create Account' : 'Verify email address'}
        </h1>
        <p className="text-xs text-[#565959] mb-4">
          {step === 'details'
            ? 'We will send a 6-digit OTP to verify your email.'
            : `Enter the OTP sent to ${form.email}`}
        </p>

        {error && (
          <div className="mb-4 rounded-md border border-red-300 bg-red-50 px-3 py-2 text-xs text-[#cc0c39]">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-4 rounded-md border border-green-300 bg-green-50 px-3 py-2 text-xs text-[#007600] flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <span>{message}</span>
          </div>
        )}

        {devOtp && (
          <div className="mb-4 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
            Dev mode (SMTP not configured) — Your OTP: <strong className="tracking-widest">{devOtp}</strong>
          </div>
        )}

        {step === 'details' ? (
          <form onSubmit={handleSendOtp} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-[#0f1111] mb-1">Your name</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="First and last name" className={inputClass} />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0f1111] mb-1">Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" className={inputClass} />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0f1111] mb-1">Mobile number (optional)</label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit mobile number" className={inputClass} />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0f1111] mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                  placeholder="At least 8 characters"
                  className={`${inputClass} pr-9`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-2.5 text-gray-500"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0f1111] mb-1">Re-enter password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                required
                minLength={8}
                className={inputClass}
              />
            </div>

            <button type="submit" disabled={submitting} className="btn-cart w-full py-2 text-sm font-medium mt-2">
              {submitting ? 'Sending OTP...' : 'Verify email & Continue'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0f1111] mb-1">Enter OTP</label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="000000"
                required
                className="w-full text-center text-xl tracking-[0.5em] font-bold rounded border border-[#a6a6a6] bg-white px-3 py-2 text-[#0f1111] focus:border-[#007185] outline-none"
              />
            </div>

            <button type="submit" disabled={submitting || otp.length !== 6} className="btn-cart w-full py-2 text-sm font-medium">
              {submitting ? 'Verifying...' : 'Create your account'}
            </button>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => {
                  setStep('details');
                  setOtp('');
                  setError('');
                }}
                className="inline-flex items-center gap-1 retail-link"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Change email
              </button>
              <button
                type="button"
                disabled={resendTimer > 0 || submitting}
                onClick={() => handleSendOtp()}
                className="retail-link disabled:text-gray-400 disabled:no-underline"
              >
                {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
              </button>
            </div>
          </form>
        )}

        <div className="border-t border-gray-200 mt-5 pt-4 text-xs text-[#0f1111]">
          Already have an account?{' '}
          <Link to="/login" className="retail-link font-medium">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
