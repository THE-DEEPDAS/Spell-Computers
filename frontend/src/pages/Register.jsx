import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { userAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { setSessionFromOtp } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState('details');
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

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSendOtp = async (e) => {
    if (e) e.preventDefault();
    setError('');
    setMessage('');
    setDevOtp('');

    if (form.name.trim().length < 2) return setError('Please enter your full name.');
    if (form.password.length < 8) return setError('Password must be at least 8 characters long.');
    if (form.password !== form.confirmPassword) return setError('Passwords do not match.');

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
    if (!/^\d{6}$/.test(otp.trim())) return setError('Please enter the 6-digit OTP code.');

    setSubmitting(true);
    try {
      const res = await userAPI.verifySignupOtp({ email: form.email.trim(), otp: otp.trim() });
      setSessionFromOtp(res.data.token, res.data.user);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid or expired OTP.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[75vh] bg-[#faf8f4] flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-[420px] paper-card p-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold mb-1">
          {step === 'details' ? 'Join Spell Computers' : 'Email Verification'}
        </p>
        <h1 className="font-display text-3xl font-medium text-[#181816] mb-1.5">
          {step === 'details' ? 'Create Account' : 'Enter Code'}
        </h1>
        <p className="text-xs text-[#635f57] mb-5">
          {step === 'details'
            ? 'We will send a 6-digit code to verify your email address.'
            : `Enter the verification code sent to ${form.email}`}
        </p>

        {error && (
          <div className="mb-4 rounded-sm border border-[#b85d3b]/40 bg-[#b85d3b]/10 px-3.5 py-2.5 text-xs text-[#7f361b]">
            {error}
          </div>
        )}
        {message && (
          <div className="mb-4 rounded-sm border border-[#2f6f4e]/30 bg-[#2f6f4e]/10 px-3.5 py-2.5 text-xs text-[#2f6f4e] flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <span>{message}</span>
          </div>
        )}
        {devOtp && (
          <div className="mb-4 rounded-sm border border-[#b85d3b]/30 bg-[#f2ede4] px-3.5 py-2.5 text-xs text-[#181816]">
            Dev mode (SMTP not configured) — OTP: <strong className="tracking-widest">{devOtp}</strong>
          </div>
        )}

        {step === 'details' ? (
          <form onSubmit={handleSendOtp} className="space-y-3.5">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#3b3934]">Full Name</span>
              <input name="name" value={form.name} onChange={handleChange} required className="field-input" />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#3b3934]">Email Address</span>
              <input type="email" name="email" value={form.email} onChange={handleChange} required className="field-input" />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#3b3934]">Mobile Number (optional)</span>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} className="field-input" />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#3b3934]">Password (min 8 characters)</span>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange} required minLength={8} className="field-input pr-10" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-[#635f57]">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#3b3934]">Confirm Password</span>
              <input type={showPassword ? 'text' : 'password'} name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required minLength={8} className="field-input" />
            </label>
            <button type="submit" disabled={submitting} className="btn-primary w-full py-3 text-xs uppercase tracking-wider mt-2">
              {submitting ? 'Sending OTP...' : 'Send Verification OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#3b3934]">6-Digit OTP</span>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="000000"
                required
                className="field-input text-center text-2xl tracking-[0.5em] font-semibold"
              />
            </label>
            <button type="submit" disabled={submitting || otp.length !== 6} className="btn-primary w-full py-3 text-xs uppercase tracking-wider">
              {submitting ? 'Verifying...' : 'Verify & Create Account'}
            </button>
            <div className="flex items-center justify-between text-xs pt-1">
              <button type="button" onClick={() => { setStep('details'); setOtp(''); setError(''); }} className="inline-flex items-center gap-1 text-[#635f57] hover:text-[#1b3b4b]">
                <ArrowLeft className="h-3.5 w-3.5" /> Change email
              </button>
              <button type="button" disabled={resendTimer > 0 || submitting} onClick={() => handleSendOtp()} className="editorial-link font-medium disabled:text-[#a6a095]">
                {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
              </button>
            </div>
          </form>
        )}

        <div className="craft-divider my-6" />
        <p className="text-center text-xs text-[#635f57]">
          Already have an account?{' '}
          <Link to="/login" className="text-[#1b3b4b] font-semibold hover:text-[#b85d3b]">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
