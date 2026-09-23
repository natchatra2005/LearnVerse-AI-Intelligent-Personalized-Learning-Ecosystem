import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, ArrowLeft, Cpu, Database, Server } from 'lucide-react';

export const AdminAnalyticsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/admin')}
        className="flex items-center space-x-2 text-sm font-semibold text-slate-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Admin Panel</span>
      </button>

      <div>
        <h1 className="text-2xl font-bold text-white">Platform Infrastructure & RAG Analytics</h1>
        <p className="text-sm text-slate-400">Monitor vector store collections, API latency, and model tokens</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2">
          <Cpu className="h-6 w-6 text-cyan-400" />
          <span className="text-xs font-semibold text-slate-400 uppercase block">RAG Query Latency</span>
          <h3 className="text-2xl font-bold text-white">240 ms (Avg)</h3>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2">
          <Database className="h-6 w-6 text-emerald-400" />
          <span className="text-xs font-semibold text-slate-400 uppercase block">ChromaDB Chunks</span>
          <h3 className="text-2xl font-bold text-white">3,840 Vectors</h3>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-2">
          <Server className="h-6 w-6 text-purple-400" />
          <span className="text-xs font-semibold text-slate-400 uppercase block">Spring Boot API Uptime</span>
          <h3 className="text-2xl font-bold text-white">99.98%</h3>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalyticsPage;
