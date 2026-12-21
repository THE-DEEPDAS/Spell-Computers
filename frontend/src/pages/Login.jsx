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
      if (user?.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate(redirectTo, { replace: true });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to sign in. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[75vh] bg-white flex flex-col items-center px-4 py-12">
      <div className="w-full max-w-[360px]">
        <div className="border border-[#d5d9d9] rounded-lg p-6">
          <h1 className="text-2xl font-medium text-[#0f1111] mb-4">Sign in</h1>

          {error && (
            <div className="mb-4 rounded-md border border-red-300 bg-red-50 px-3 py-2.5 text-xs text-[#cc0c39]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0f1111] mb-1">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded border border-[#a6a6a6] bg-white px-3 py-2 text-sm text-[#0f1111] focus:border-[#007185] focus:ring-1 focus:ring-[#007185] outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-[#0f1111]">Password</label>
                <Link to="/forgot-password" className="retail-link text-xs">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded border border-[#a6a6a6] bg-white pl-3 pr-9 py-2 text-sm text-[#0f1111] focus:border-[#007185] focus:ring-1 focus:ring-[#007185] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-2.5 text-gray-500 hover:text-gray-800"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-cart w-full py-2 text-sm font-medium"
            >
              {submitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <p className="text-[11px] text-[#565959] mt-4 leading-relaxed">
            By continuing, you agree to Spell Computers Bilimora's store terms and privacy practices.
          </p>
        </div>

        <div className="relative my-5 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <span className="relative bg-white px-2 text-xs text-[#565959]">New to Spell Computers?</span>
        </div>

        <Link
          to="/register"
          className="block w-full text-center rounded-lg border border-[#d5d9d9] bg-white hover:bg-[#f7f8f8] py-2 text-xs font-medium text-[#0f1111] shadow-sm"
        >
          Create your Spell Computers account
        </Link>
      </div>
    </div>
  );
};

export default Login;
