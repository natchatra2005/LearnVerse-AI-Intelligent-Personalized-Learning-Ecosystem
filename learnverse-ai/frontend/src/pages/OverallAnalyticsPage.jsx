import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { BarChart3, Award, Flame, CheckCircle2 } from 'lucide-react';

export const OverallAnalyticsPage = () => {
  const coursePerformance = [
    { course: 'Natural Language Processing', score: 72 },
    { course: 'Machine Learning', score: 85 },
    { course: 'Deep Learning', score: 68 },
    { course: 'Data Structures', score: 92 }
  ];

  const masteryDistribution = [
    { name: 'Strong (>=75%)', value: 5, color: '#10b981' },
    { name: 'Moderate (50-74%)', value: 3, color: '#f59e0b' },
    { name: 'Weak (<50%)', value: 1, color: '#ef4444' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Overall Learning Analytics</h1>
        <p className="text-sm text-slate-400">Aggregated performance across all subjects and courses</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <span className="text-xs font-semibold text-slate-400 uppercase">Cumulative Average</span>
          <h3 className="text-3xl font-bold text-cyan-400 mt-1">79.2%</h3>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <span className="text-xs font-semibold text-slate-400 uppercase">Quizzes Completed</span>
          <h3 className="text-3xl font-bold text-white mt-1">12 Quizzes</h3>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <span className="text-xs font-semibold text-slate-400 uppercase">Study Streak</span>
          <h3 className="text-3xl font-bold text-orange-400 mt-1">5 Days</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Performance Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
          <h3 className="text-base font-bold text-white">Average Score by Course</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={coursePerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="course" stroke="#64748b" tick={{ fontSize: 11 }} />
                <YAxis stroke="#64748b" domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Bar dataKey="score" fill="#06b6d4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Mastery Pie */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
          <h3 className="text-base font-bold text-white">Topic Mastery Breakdown</h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={masteryDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {masteryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverallAnalyticsPage;
