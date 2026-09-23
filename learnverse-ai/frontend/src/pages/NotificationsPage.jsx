import React, { useState } from 'react';
import { Bell, CheckCircle2, AlertTriangle, Award, Sparkles, Check } from 'lucide-react';

export const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([
    { id: 'n-1', title: 'Material Processing Ready', desc: 'NLP_Unit_1_Fundamentals.pdf processed into ChromaDB vector store.', time: '10 mins ago', type: 'READY', read: false },
    { id: 'n-2', title: 'Quiz Completed', desc: 'Attempted NLP Practice Quiz. Score: 70%.', time: '1 hour ago', type: 'QUIZ', read: false },
    { id: 'n-3', title: 'New Recommendation Generated', desc: 'AI engine flagged weak topic: Stemming Algorithms.', time: '2 hours ago', type: 'REC', read: true },
    { id: 'n-4', title: 'Achievement Unlocked!', desc: 'Unlocked badge: RAG Pioneer (100 XP awarded).', time: 'Yesterday', type: 'BADGE', read: true }
  ]);

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Notifications</h1>
          <p className="text-sm text-slate-400">Application events, document processing alerts & achievements</p>
        </div>

        <button
          onClick={markAllRead}
          className="px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-cyan-400 rounded-xl text-xs font-semibold flex items-center space-x-1.5"
        >
          <Check className="h-3.5 w-3.5" />
          <span>Mark All as Read</span>
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
        {notifications.map((n) => (
          <div
            key={n.id}
            onClick={() => markRead(n.id)}
            className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-4 cursor-pointer ${
              !n.read ? 'bg-slate-950 border-cyan-500/30' : 'bg-slate-950/40 border-slate-800/80 opacity-70'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className="h-8 w-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                <Bell className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <span>{n.title}</span>
                  {!n.read && <span className="h-2 w-2 rounded-full bg-cyan-400"></span>}
                </h4>
                <p className="text-xs text-slate-300 mt-0.5">{n.desc}</p>
                <span className="text-[11px] text-slate-500 mt-1 block">{n.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsPage;
