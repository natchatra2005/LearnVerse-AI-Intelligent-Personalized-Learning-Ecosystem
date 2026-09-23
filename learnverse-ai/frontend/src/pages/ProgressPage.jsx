import React from 'react';
import { TrendingUp, Target, CheckCircle2, Award } from 'lucide-react';

export const ProgressPage = () => {
  const milestones = [
    { title: 'Upload First PDF Material', completed: true, date: '2026-09-20' },
    { title: 'Chat with RAG AI Tutor', completed: true, date: '2026-09-21' },
    { title: 'Complete First Assessment Quiz', completed: true, date: '2026-09-21' },
    { title: 'Achieve 80%+ Score in NLP Quiz', completed: true, date: '2026-09-22' },
    { title: 'Master 10 Study Topics', completed: false, date: 'In Progress' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Learning Progress Tracker</h1>
        <p className="text-sm text-slate-400">Track your academic milestones and weekly learning goals</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-xl">
        <h3 className="text-lg font-bold text-white">Academic Goals & Milestones</h3>

        <div className="space-y-4">
          {milestones.map((m, i) => (
            <div
              key={i}
              className="p-4 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <div
                  className={`h-8 w-8 rounded-full flex items-center justify-center ${
                    m.completed ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <span className={`text-sm font-semibold ${m.completed ? 'text-white' : 'text-slate-400'}`}>
                  {m.title}
                </span>
              </div>
              <span className="text-xs text-slate-500">{m.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressPage;
