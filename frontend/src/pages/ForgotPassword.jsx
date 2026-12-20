import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Eye, EyeOff, KeyRound, Lock, Mail } from 'lucide-react';
import { userAPI } from '../services/api';

const ForgotPassword = ({ isAdminContext = false, onDone }) => {
  const [step, setStep] = useState('email'); // 'email' | 'reset' | 'success'
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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

  const handleRequestOtp = async (e) => {
    if (e) e.preventDefault();
    setError('');
    setMessage('');
    setDevOtp('');
    setSubmitting(true);

    try {
      const res = await userAPI.forgotPassword(email.trim());
      setMessage(res.message || 'If an account exists, a reset code has been sent.');
      setResendTimer(res.data?.resendAfterSeconds || 30);
      if (res.data?.devOtp) {
        setDevOtp(res.data.devOtp);
      }
      setStep('reset');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to send password reset code.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!/^\d{6}$/.test(otp.trim())) {
      setError('Please enter the 6-digit OTP code.');
      return;
    }
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await userAPI.resetPassword({
        email: email.trim(),
        otp: otp.trim(),
        newPassword,
      });
      setMessage(res.message || 'Password reset successfully!');
      setStep('success');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password.');
    } finally {
      setSubmitting(false);
    }
  };

  const content = (
    <div className="w-full max-w-md bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-2xl">
      <div className="text-center mb-8">
        <div className="mx-auto mb-3 w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
          <KeyRound className="h-6 w-6" />
        </div>
        <h1 className="text-2xl font-bold text-white">
          {isAdminContext ? 'Reset Admin Password' : 'Forgot Password'}
        </h1>
        <p className="text-gray-400 mt-2 text-sm">
          {step === 'email' && 'Enter your registered email to receive a 6-digit OTP.'}
          {step === 'reset' && `Enter the OTP sent to ${email} and choose a new password.`}
          {step === 'success' && 'Your password has been updated.'}
        </p>
      </div>

      {error && (
        <div className="mb-5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      )}

      {message && step !== 'success' && (
        <div className="mb-5 rounded-lg border border-green-500/40 bg-green-500/10 px-4 py-3 text-sm text-green-200">
          {message}
        </div>
      )}

      {devOtp && step === 'reset' && (
        <div className="mb-5 rounded-lg border border-yellow-500/40 bg-yellow-500/10 px-4 py-3 text-sm text-yellow-200">
          Dev mode (SMTP not configured) — Reset OTP: <strong className="tracking-widest">{devOtp}</strong>
        </div>
      )}

      {step === 'email' && (
        <form onSubmit={handleRequestOtp} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder={isAdminContext ? 'admin@example.com' : 'you@example.com'}
                className="w-full rounded-lg bg-gray-900 border border-gray-700 pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 py-3 font-semibold text-white transition"
          >
            {submitting ? 'Sending OTP...' : 'Send Reset OTP'}
          </button>
        </form>
      )}

      {step === 'reset' && (
        <form onSubmit={handleResetPassword} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">6-Digit OTP</label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              required
              placeholder="000000"
              className="w-full text-center text-xl tracking-[0.5em] font-bold rounded-lg bg-gray-900 border border-gray-700 px-4 py-2.5 text-white focus:border-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">New Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={8}
                placeholder="At least 8 characters"
                className="w-full rounded-lg bg-gray-900 border border-gray-700 pl-10 pr-11 py-3 text-white focus:border-blue-500 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-200"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Confirm New Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={8}
                placeholder="Re-enter new password"
                className="w-full rounded-lg bg-gray-900 border border-gray-700 pl-10 pr-4 py-3 text-white focus:border-blue-500 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 py-3 font-semibold text-white transition"
          >
            {submitting ? 'Resetting...' : 'Reset Password'}
          </button>

          <div className="flex items-center justify-between text-sm pt-1">
            <button
              type="button"
              onClick={() => {
                setStep('email');
                setOtp('');
                setError('');
              }}
              className="inline-flex items-center gap-1 text-gray-400 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Change email
            </button>
            <button
              type="button"
              disabled={resendTimer > 0 || submitting}
              onClick={() => handleRequestOtp()}
              className="text-blue-400 hover:text-blue-300 disabled:text-gray-500"
            >
              {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
            </button>
          </div>
        </form>
      )}

      {step === 'success' && (
        <div className="text-center space-y-5">
          <div className="mx-auto w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="text-gray-300 text-sm">{message}</p>
          {onDone ? (
            <button
              type="button"
              onClick={onDone}
              className="w-full rounded-lg bg-blue-600 hover:bg-blue-500 py-3 font-semibold text-white"
            >
              Back to Admin Sign In
            </button>
          ) : (
            <Link
              to="/login"
              className="block w-full rounded-lg bg-blue-600 hover:bg-blue-500 py-3 font-semibold text-white"
            >
              Back to Sign In
            </Link>
          )}
        </div>
      )}

      {step !== 'success' && (
        <div className="mt-6 text-center text-sm">
          {onDone ? (
            <button type="button" onClick={onDone} className="text-blue-400 hover:text-blue-300">
              Back to Admin Sign In
            </button>
          ) : (
            <Link to="/login" className="text-blue-400 hover:text-blue-300">
              Back to Sign In
            </Link>
          )}
        </div>
      )}
    </div>
  );

  if (isAdminContext) return content;

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4 py-16">
      {content}
    </div>
  );
};

export default ForgotPassword;
