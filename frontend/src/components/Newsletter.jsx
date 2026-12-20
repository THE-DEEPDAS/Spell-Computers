import React, { useState } from 'react';
import { Mail, Send, Gift, Shield, Truck } from 'lucide-react';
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
      setTimeout(() => setSubscribed(false), 4000);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to subscribe right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const benefits = [
    {
      icon: Gift,
      title: 'Exclusive Offers',
      description: 'Get early access to sales and special discounts'
    },
    {
      icon: Shield,
      title: 'Product Updates',
      description: 'Stay informed about new products and features'
    },
    {
      icon: Truck,
      title: 'Service Alerts',
      description: 'Receive notifications about maintenance and support'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Stay Updated with Spell Computers
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Subscribe to our newsletter for exclusive offers, product updates, 
            and the latest tech news from Bilimora's premier computer shop
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Newsletter Form */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
            <div className="text-center mb-8">
              <Mail className="w-16 h-16 text-blue-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">
                Subscribe Now
              </h3>
              <p className="text-blue-100">
                Join 5000+ satisfied customers who stay updated
              </p>
            </div>

            {subscribed ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-white mb-2">
                  Successfully Subscribed!
                </h4>
                <p className="text-blue-100">
                  Thank you for subscribing to our newsletter
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full px-6 py-4 bg-white/20 border border-white/30 rounded-xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                    required
                  />
                </div>
                
                {error && (
                  <div className="rounded-lg bg-red-500/20 border border-red-400/40 px-4 py-2 text-sm text-red-100">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <Send className="w-5 h-5" />
                  <span>{submitting ? 'Subscribing...' : 'Subscribe to Newsletter'}</span>
                </button>
                
                <p className="text-xs text-blue-200 text-center">
                  By subscribing, you agree to receive marketing emails from Spell Computers. 
                  You can unsubscribe at any time.
                </p>
              </form>
            )}
          </div>

          {/* Benefits */}
          <div className="space-y-6">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div
                  key={index}
                  className="flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">
                      {benefit.title}
                    </h4>
                    <p className="text-blue-100">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-blue-100 text-sm">
              Join our community of tech enthusiasts in Bilimora
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
