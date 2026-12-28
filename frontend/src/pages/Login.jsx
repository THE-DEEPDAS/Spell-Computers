import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const user = await login({ email: email.trim(), password });
      if (user?.role === 'admin') navigate('/admin', { replace: true });
      else navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to sign in. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[75vh] bg-[#faf8f4] flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-[400px] paper-card p-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold mb-1">
          Account
        </p>
        <h1 className="font-display text-3xl font-medium text-[#181816] mb-6">Sign in</h1>

        {error && (
          <div className="mb-5 rounded-sm border border-[#b85d3b]/40 bg-[#b85d3b]/10 px-3.5 py-2.5 text-xs text-[#7f361b]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block space-y-1">
            <span className="text-xs font-medium text-[#3b3934]">Email address</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="field-input" />
          </label>

          <label className="block space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#3b3934]">Password</span>
              <Link to="/forgot-password" className="text-xs editorial-link">Forgot password?</Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="field-input pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-[#635f57] hover:text-[#181816]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </label>

          <button type="submit" disabled={submitting} className="btn-primary w-full py-3 text-xs uppercase tracking-wider mt-2">
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="craft-divider my-6" />

        <p className="text-center text-xs text-[#635f57]">
          New to Spell Computers?{' '}
          <Link to="/register" className="text-[#1b3b4b] font-semibold hover:text-[#b85d3b]">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
