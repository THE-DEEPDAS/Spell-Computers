import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { userAPI } from '../services/api';

const ForgotPassword = ({ isAdminContext = false, onDone }) => {
  const [step, setStep] = useState('email');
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
    if (!/^\d{6}$/.test(otp.trim())) return setError('Please enter the 6-digit OTP code.');
    if (newPassword.length < 8) return setError('New password must be at least 8 characters long.');
    if (newPassword !== confirmPassword) return setError('Passwords do not match.');

    setSubmitting(true);
    try {
      const res = await userAPI.resetPassword({ email: email.trim(), otp: otp.trim(), newPassword });
      setMessage(res.message || 'Password reset successfully.');
      setStep('success');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password.');
    } finally {
      setSubmitting(false);
    }
  };

  const card = (
    <div className="w-full max-w-[400px] paper-card p-8">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold mb-1">
        {isAdminContext ? 'Admin Recovery' : 'Account Recovery'}
      </p>
      <h1 className="font-display text-2xl font-medium text-[#181816] mb-1.5">
        {isAdminContext ? 'Reset Admin Password' : 'Forgot Password'}
      </h1>
      <p className="text-xs text-[#635f57] mb-5">
        {step === 'email' && 'Enter your email address to receive a 6-digit reset OTP.'}
        {step === 'reset' && `Enter the OTP sent to ${email} and choose a new password.`}
        {step === 'success' && 'Your password has been updated.'}
      </p>

      {error && (
        <div className="mb-4 rounded-sm border border-[#b85d3b]/40 bg-[#b85d3b]/10 px-3.5 py-2.5 text-xs text-[#7f361b]">{error}</div>
      )}
      {message && step !== 'success' && (
        <div className="mb-4 rounded-sm border border-[#2f6f4e]/30 bg-[#2f6f4e]/10 px-3.5 py-2.5 text-xs text-[#2f6f4e]">{message}</div>
      )}
      {devOtp && step === 'reset' && (
        <div className="mb-4 rounded-sm border border-[#b85d3b]/30 bg-[#f2ede4] px-3.5 py-2.5 text-xs text-[#181816]">
          Dev mode (SMTP not configured) — Reset OTP: <strong className="tracking-widest">{devOtp}</strong>
        </div>
      )}

      {step === 'email' && (
        <form onSubmit={handleRequestOtp} className="space-y-4">
          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#3b3934]">Email address</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="field-input" />
          </label>
          <button type="submit" disabled={submitting} className="btn-primary w-full py-3 text-xs uppercase tracking-wider">
            {submitting ? 'Sending OTP...' : 'Send Reset OTP'}
          </button>
        </form>
      )}

      {step === 'reset' && (
        <form onSubmit={handleResetPassword} className="space-y-3.5">
          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#3b3934]">6-digit OTP</span>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              required
              className="field-input text-center text-xl tracking-[0.5em] font-semibold"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#3b3934]">New password</span>
            <div className="relative">
              <input type={showPassword ? 'text' : 'password'} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required minLength={8} className="field-input pr-10" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-3 text-[#635f57]">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </label>
          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#3b3934]">Confirm new password</span>
            <input type={showPassword ? 'text' : 'password'} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required minLength={8} className="field-input" />
          </label>
          <button type="submit" disabled={submitting} className="btn-primary w-full py-3 text-xs uppercase tracking-wider">
            {submitting ? 'Resetting...' : 'Save New Password'}
          </button>
          <div className="flex items-center justify-between text-xs pt-1">
            <button type="button" onClick={() => { setStep('email'); setOtp(''); setError(''); }} className="inline-flex items-center gap-1 text-[#635f57] hover:text-[#1b3b4b]">
              <ArrowLeft className="h-3.5 w-3.5" /> Change email
            </button>
            <button type="button" disabled={resendTimer > 0 || submitting} onClick={() => handleRequestOtp()} className="editorial-link font-medium disabled:text-[#a6a095]">
              {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
            </button>
          </div>
        </form>
      )}

      {step === 'success' && (
        <div className="text-center space-y-4 py-2">
          <CheckCircle2 className="h-11 w-11 text-[#2f6f4e] mx-auto stroke-[1.5]" />
          <p className="text-sm text-[#3b3934]">{message}</p>
          {onDone ? (
            <button type="button" onClick={onDone} className="btn-primary w-full py-3 text-xs uppercase tracking-wider">
              Back to Admin Sign In
            </button>
          ) : (
            <Link to="/login" className="btn-primary block w-full py-3 text-xs uppercase tracking-wider">
              Back to Sign In
            </Link>
          )}
        </div>
      )}

      {step !== 'success' && (
        <div className="craft-divider mt-6 mb-4" />
      )}
      {step !== 'success' && (
        <div className="text-center text-xs">
          {onDone ? (
            <button type="button" onClick={onDone} className="editorial-link font-medium">Back to Admin Sign In</button>
          ) : (
            <Link to="/login" className="editorial-link font-medium">Back to Sign In</Link>
          )}
        </div>
      )}
    </div>
  );

  if (isAdminContext) return card;

  return (
    <div className="min-h-[75vh] bg-[#faf8f4] flex items-center justify-center px-4 py-14">
      {card}
    </div>
  );
};

export default ForgotPassword;
