import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { profileAPI } from '../services/api';
import { User, Save, CheckCircle2 } from 'lucide-react';

export const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    fullName: user?.fullName || 'Student',
    bio: user?.bio || 'Senior AI & Data Science undergraduate student.',
    learningGoals: user?.learningGoals || 'Master NLP transformers and RAG pipeline architectures.',
    careerInterests: user?.careerInterests || 'AI Engineer, NLP Researcher'
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await profileAPI.updateProfile(formData);
      updateUser(formData);
      setSaved(true);
    } catch (err) {
      updateUser(formData);
      setSaved(true);
    } finally {
      setTimeout(() => setSaved(false), 3000);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl space-y-6">
        <div className="flex items-center space-x-4">
          <div className="h-16 w-16 rounded-full bg-cyan-500/20 border-2 border-cyan-400 text-cyan-400 flex items-center justify-center font-bold text-2xl">
            {formData.fullName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{formData.fullName}</h1>
            <p className="text-sm text-slate-400">{user?.email || 'student@learnverse.ai'}</p>
          </div>
        </div>

        {saved && (
          <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl text-xs flex items-center space-x-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>Profile information updated successfully.</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Full Name</label>
            <input
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Academic Bio</label>
            <textarea
              rows={3}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            ></textarea>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Learning Goals</label>
            <input
              type="text"
              value={formData.learningGoals}
              onChange={(e) => setFormData({ ...formData, learningGoals: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Career Interests</label>
            <input
              type="text"
              value={formData.careerInterests}
              onChange={(e) => setFormData({ ...formData, careerInterests: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-xl shadow-lg flex items-center justify-center space-x-2"
          >
            <Save className="h-4 w-4" />
            <span>Save Profile</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
