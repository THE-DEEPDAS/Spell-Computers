import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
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
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <div className="craft-divider mb-16" />
      <div className="max-w-xl mx-auto text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold mb-2">
          Stay Informed
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#181816]">
          Notes from Spell Computers
        </h2>
        <p className="text-sm text-[#635f57] mt-2">
          Occasional updates on new arrivals, seasonal offers, and store announcements in Bilimora.
        </p>

        {subscribed ? (
          <div className="mt-6 inline-flex items-center gap-2 text-sm text-[#2f6f4e] font-medium">
            <CheckCircle2 className="h-4 w-4" />
            Thank you for subscribing.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="field-input flex-1"
            />
            <button type="submit" disabled={submitting} className="btn-primary px-6 py-2.5 text-xs uppercase tracking-wider whitespace-nowrap">
              {submitting ? 'Joining...' : 'Subscribe'}
            </button>
          </form>
        )}

        {error && <p className="mt-2 text-xs text-[#b85d3b]">{error}</p>}
      </div>
    </section>
  );
};

export default Newsletter;
