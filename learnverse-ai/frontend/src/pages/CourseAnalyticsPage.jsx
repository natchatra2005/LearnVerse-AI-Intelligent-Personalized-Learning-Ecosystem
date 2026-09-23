import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar
} from 'recharts';
import { BarChart3, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

export const CourseAnalyticsPage = () => {
  const { courseId } = useParams();

  const [scoreHistory] = useState([
    { attempt: 'Quiz 1', score: 55 },
    { attempt: 'Quiz 2', score: 62 },
    { attempt: 'Quiz 3', score: 70 },
    { attempt: 'Quiz 4', score: 82 }
  ]);

  const [topicScores] = useState([
    { topic: 'Tokenization', score: 90 },
    { topic: 'N-Grams', score: 85 },
    { topic: 'Lemmatization', score: 55 },
    { topic: 'Stemming', score: 40 }
  ]);

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <span className="text-xs font-semibold text-slate-400 uppercase">Latest Score</span>
          <h3 className="text-3xl font-bold text-cyan-400 mt-1">82%</h3>
          <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
            <TrendingUp className="h-3.5 w-3.5" /> +12% improvement
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <span className="text-xs font-semibold text-slate-400 uppercase">Strong Topics</span>
          <h3 className="text-3xl font-bold text-emerald-400 mt-1">2 Topics</h3>
          <p className="text-xs text-slate-400 mt-1">Accuracy &ge; 75%</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <span className="text-xs font-semibold text-slate-400 uppercase">Needs Revision</span>
          <h3 className="text-3xl font-bold text-amber-400 mt-1">1 Topic</h3>
          <p className="text-xs text-slate-400 mt-1">Stemming Algorithms (40%)</p>
        </div>
      </div>

      {/* Recharts Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Score Trend */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <LineChart className="h-5 w-5 text-cyan-400" />
            <span>Quiz Score Progress Over Time</span>
          </h3>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={scoreHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="attempt" stroke="#64748b" textAnchor="end" tick={{ fontSize: 12 }} />
                <YAxis stroke="#64748b" domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Line type="monotone" dataKey="score" stroke="#06b6d4" strokeWidth={3} dot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Topic Mastery Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-xl">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-cyan-400" />
            <span>Topic Accuracy Breakdown</span>
          </h3>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topicScores}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="topic" stroke="#64748b" tick={{ fontSize: 11 }} />
                <YAxis stroke="#64748b" domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                <Bar dataKey="score" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseAnalyticsPage;
