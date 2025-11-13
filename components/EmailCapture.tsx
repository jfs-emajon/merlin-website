"use client";

import { useState } from 'react';

export default function EmailCapture() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) return;

    setStatus('loading');

    // For now, just simulate a successful submission
    // In production, you'd send this to your backend or email service
    setTimeout(() => {
      console.log('Email captured:', email);
      setStatus('success');
      setMessage('Thank you! We\'ll be in touch soon.');
      setEmail('');

      // Reset after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
    }, 1000);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-6 py-3 bg-merlin-dark/50 border border-merlin-teal/30 rounded-lg
                     text-white placeholder-gray-400 focus:outline-none focus:border-merlin-teal
                     backdrop-blur-sm transition-all duration-300"
            required
            disabled={status === 'loading' || status === 'success'}
          />
          <button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className="px-8 py-3 bg-gradient-to-r from-merlin-teal to-merlin-cyan text-merlin-dark
                     font-semibold rounded-lg hover:shadow-lg hover:shadow-merlin-teal/25
                     transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
                     transform hover:scale-105 active:scale-95"
          >
            {status === 'loading' ? 'Joining...' :
             status === 'success' ? 'Joined!' :
             'Join Waitlist'}
          </button>
        </div>
      </form>

      {message && (
        <p className={`mt-4 text-center text-sm animate-fade-in ${
          status === 'success' ? 'text-merlin-teal' : 'text-red-400'
        }`}>
          {message}
        </p>
      )}
    </div>
  );
}