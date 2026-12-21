import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Eye, EyeOff } from 'lucide-react';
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
      if (res.data?.devOtp) setDevOtp(res.data.devOtp);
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

  const inputClass =
    'w-full rounded border border-[#a6a6a6] bg-white px-3 py-2 text-sm text-[#0f1111] focus:border-[#007185] focus:ring-1 focus:ring-[#007185] outline-none';

  const card = (
    <div className="w-full max-w-[380px] bg-white border border-[#d5d9d9] rounded-lg p-6 shadow-sm">
      <h1 className="text-2xl font-medium text-[#0f1111] mb-1">
        {isAdminContext ? 'Reset Admin Password' : 'Password assistance'}
      </h1>
      <p className="text-xs text-[#565959] mb-4">
        {step === 'email' && 'Enter the email address associated with your account to receive a 6-digit OTP.'}
        {step === 'reset' && `Enter the OTP sent to ${email} and choose a new password.`}
        {step === 'success' && 'Your password has been updated successfully.'}
      </p>

      {error && (
        <div className="mb-4 rounded-md border border-red-300 bg-red-50 px-3 py-2 text-xs text-[#cc0c39]">
          {error}
        </div>
      )}

      {message && step !== 'success' && (
        <div className="mb-4 rounded-md border border-green-300 bg-green-50 px-3 py-2 text-xs text-[#007600]">
          {message}
        </div>
      )}

      {devOtp && step === 'reset' && (
        <div className="mb-4 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          Dev mode (SMTP not configured) — Reset OTP: <strong className="tracking-widest">{devOtp}</strong>
        </div>
      )}

      {step === 'email' && (
        <form onSubmit={handleRequestOtp} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#0f1111] mb-1">Email address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={inputClass} />
          </div>
          <button type="submit" disabled={submitting} className="btn-cart w-full py-2 text-sm font-medium">
            {submitting ? 'Sending OTP...' : 'Send reset OTP'}
          </button>
        </form>
      )}

      {step === 'reset' && (
        <form onSubmit={handleResetPassword} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-[#0f1111] mb-1">6-digit OTP</label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              required
              placeholder="000000"
              className="w-full text-center text-xl tracking-[0.5em] font-bold rounded border border-[#a6a6a6] bg-white px-3 py-2 text-[#0f1111] focus:border-[#007185] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0f1111] mb-1">New password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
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
            <label className="block text-xs font-bold text-[#0f1111] mb-1">Confirm new password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={8}
              className={inputClass}
            />
          </div>

          <button type="submit" disabled={submitting} className="btn-cart w-full py-2 text-sm font-medium">
            {submitting ? 'Resetting...' : 'Save new password'}
          </button>

          <div className="flex items-center justify-between text-xs pt-1">
            <button
              type="button"
              onClick={() => {
                setStep('email');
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
              onClick={() => handleRequestOtp()}
              className="retail-link disabled:text-gray-400"
            >
              {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
            </button>
          </div>
        </form>
      )}

      {step === 'success' && (
        <div className="text-center space-y-4 py-2">
          <CheckCircle2 className="h-12 w-12 text-[#007600] mx-auto" />
          <p className="text-sm text-[#333]">{message}</p>
          {onDone ? (
            <button type="button" onClick={onDone} className="btn-cart w-full py-2 text-sm">
              Back to Admin Sign In
            </button>
          ) : (
            <Link to="/login" className="btn-cart block w-full py-2 text-sm">
              Back to Sign In
            </Link>
          )}
        </div>
      )}

      {step !== 'success' && (
        <div className="border-t border-gray-200 mt-5 pt-3 text-center text-xs">
          {onDone ? (
            <button type="button" onClick={onDone} className="retail-link font-medium">
              Back to Admin Sign In
            </button>
          ) : (
            <Link to="/login" className="retail-link font-medium">
              Back to Sign In
            </Link>
          )}
        </div>
      )}
    </div>
  );

  if (isAdminContext) return card;

  return (
    <div className="min-h-[75vh] bg-white flex items-center justify-center px-4 py-12">
      {card}
    </div>
  );
};

export default ForgotPassword;
