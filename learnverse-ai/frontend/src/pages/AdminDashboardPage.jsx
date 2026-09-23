import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Users, BookOpen, BarChart3, Activity, ArrowRight } from 'lucide-react';

export const AdminDashboardPage = () => {
  const navigate = useNavigate();

  const stats = [
    { label: 'Total Registered Users', val: '142', icon: Users, color: 'text-cyan-400' },
    { label: 'Total Active Courses', val: '38', icon: BookOpen, color: 'text-blue-400' },
    { label: 'PDF Documents Vectorized', val: '215', icon: Activity, color: 'text-emerald-400' },
    { label: 'AI RAG Queries Served', val: '1,420', icon: BarChart3, color: 'text-purple-400' }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8">
        <div className="flex items-center space-x-3 mb-2">
          <ShieldAlert className="h-6 w-6 text-red-400" />
          <h1 className="text-2xl font-extrabold text-white">Administrator Management Dashboard</h1>
        </div>
        <p className="text-sm text-slate-400">System metrics, user accounts, and platform vector stores control</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase">{s.label}</span>
                <h3 className={`text-3xl font-extrabold mt-1 ${s.color}`}>{s.val}</h3>
              </div>
              <Icon className={`h-8 w-8 ${s.color}`} />
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          onClick={() => navigate('/admin/users')}
          className="bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 cursor-pointer space-y-4"
        >
          <Users className="h-8 w-8 text-cyan-400" />
          <h3 className="text-lg font-bold text-white">User Management</h3>
          <p className="text-xs text-slate-400">View student & admin accounts, toggle roles, and manage credentials.</p>
          <span className="text-xs font-semibold text-cyan-400 flex items-center gap-1">Manage Users <ArrowRight className="h-3.5 w-3.5" /></span>
        </div>

        <div
          onClick={() => navigate('/admin/courses')}
          className="bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 cursor-pointer space-y-4"
        >
          <BookOpen className="h-8 w-8 text-blue-400" />
          <h3 className="text-lg font-bold text-white">Course Management</h3>
          <p className="text-xs text-slate-400">Inspect system-wide course catalogs and document counts.</p>
          <span className="text-xs font-semibold text-cyan-400 flex items-center gap-1">Manage Courses <ArrowRight className="h-3.5 w-3.5" /></span>
        </div>

        <div
          onClick={() => navigate('/admin/analytics')}
          className="bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 cursor-pointer space-y-4"
        >
          <BarChart3 className="h-8 w-8 text-purple-400" />
          <h3 className="text-lg font-bold text-white">Platform Analytics</h3>
          <p className="text-xs text-slate-400">Monitor RAG latency, token usage, and system server logs.</p>
          <span className="text-xs font-semibold text-cyan-400 flex items-center gap-1">View Analytics <ArrowRight className="h-3.5 w-3.5" /></span>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
