import React, { useState } from 'react';
import { Settings, CheckCircle2, Lock, Sliders, Bell } from 'lucide-react';

export const SettingsPage = () => {
  const [settings, setSettings] = useState({
    theme: 'Dark Navy',
    notificationsEnabled: true,
    aiResponseDetail: 'Detailed with Citations',
    defaultDifficulty: 'Medium',
    privateProfile: true
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold">
            <Settings className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">System Settings & Preferences</h1>
            <p className="text-sm text-slate-400">Configure AI responses, theme, and privacy controls</p>
          </div>
        </div>

        {saved && (
          <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl text-xs flex items-center space-x-2">
            <CheckCircle2 className="h-4 w-4" />
            <span>Settings saved successfully.</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Default Quiz Difficulty</label>
            <select
              value={settings.defaultDifficulty}
              onChange={(e) => setSettings({ ...settings, defaultDifficulty: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">AI Response Preferences</label>
            <select
              value={settings.aiResponseDetail}
              onChange={(e) => setSettings({ ...settings, aiResponseDetail: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100"
            >
              <option value="Detailed with Citations">Detailed with Page Citations</option>
              <option value="Concise Summaries">Concise Bullet Summaries</option>
              <option value="Socratic Hints">Socratic Hints & Questions</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-slate-800">
            <div>
              <h4 className="text-sm font-semibold text-white">In-App Notifications</h4>
              <p className="text-xs text-slate-400">Receive alerts when material processing completes</p>
            </div>
            <input
              type="checkbox"
              checked={settings.notificationsEnabled}
              onChange={(e) => setSettings({ ...settings, notificationsEnabled: e.target.checked })}
              className="h-5 w-5 rounded bg-slate-900 border-slate-700 text-cyan-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-xl shadow-lg"
          >
            Save System Settings
          </button>
        </form>
      </div>
    </div>
  );
};

export default SettingsPage;
