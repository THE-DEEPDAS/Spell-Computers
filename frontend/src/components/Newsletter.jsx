import React, { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { contactAPI } from '../services/api';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setError('');
    setSubmitting(true);
    try {
      await contactAPI.subscribeNewsletter(email.trim());
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4500);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to subscribe right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-[1440px] mx-auto px-3 sm:px-5 my-5">
      <div className="bg-white border border-[#e3e6e6] rounded-md p-6 sm:p-8 text-center">
        <div className="mx-auto w-11 h-11 rounded-full bg-[#f0f2f2] text-[#007185] flex items-center justify-center mb-3">
          <Mail className="h-5 w-5" />
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-[#0f1111]">
          Get deals &amp; stock alerts from Spell Computers
        </h2>
        <p className="text-xs sm:text-sm text-[#565959] mt-1 max-w-lg mx-auto">
          Subscribe to receive exclusive laptop discounts, printer offers, and service reminders in Bilimora.
        </p>

        {subscribed ? (
          <div className="mt-4 inline-flex items-center gap-2 rounded-md bg-green-50 border border-green-200 px-4 py-2 text-sm text-[#007600] font-medium">
            <CheckCircle2 className="h-4 w-4" />
            You're subscribed! Thanks for joining.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 rounded-md border border-[#888c8c] bg-white px-3.5 py-2 text-sm text-[#0f1111] focus:border-[#007185] focus:ring-1 focus:ring-[#007185] outline-none"
            />
            <button
              type="submit"
              disabled={submitting}
              className="btn-cart px-6 py-2 text-sm whitespace-nowrap"
            >
              {submitting ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
        )}

        {error && <p className="mt-2 text-xs text-[#cc0c39]">{error}</p>}
      </div>
    </section>
  );
};

export default Newsletter;
