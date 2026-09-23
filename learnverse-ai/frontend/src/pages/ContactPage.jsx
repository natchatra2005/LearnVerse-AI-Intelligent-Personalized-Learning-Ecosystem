import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Send, CheckCircle2, ArrowLeft } from 'lucide-react';

export const ContactPage = () => {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12 flex flex-col justify-center items-center">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-sm font-semibold text-slate-400 hover:text-cyan-400 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Landing Page</span>
        </button>

        <h1 className="text-2xl font-bold text-white mb-2">Contact LearnVerse Team</h1>
        <p className="text-sm text-slate-400 mb-6">Academic feedback, bug reports, and project inquiries.</p>

        {submitted ? (
          <div className="p-6 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl text-center space-y-3">
            <CheckCircle2 className="h-10 w-10 text-cyan-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">Message Received!</h3>
            <p className="text-sm text-slate-300">Thank you for reaching out. Our research team will review your message.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Your Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                placeholder="Student Name"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Email Address</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                placeholder="email@domain.com"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Message</label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
                placeholder="Write your query or feedback here..."
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-xl shadow-lg flex items-center justify-center space-x-2"
            >
              <span>Send Message</span>
              <Send className="h-4 w-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactPage;
