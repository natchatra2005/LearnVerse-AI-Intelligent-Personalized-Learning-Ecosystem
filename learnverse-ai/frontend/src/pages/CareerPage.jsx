import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, FileText, Target, Mic, ArrowRight } from 'lucide-react';

export const CareerPage = () => {
  const navigate = useNavigate();

  const careerTools = [
    { title: 'AI Resume Analyzer', desc: 'Upload your PDF resume to extract skills, education, experience, and receive AI format optimization tips.', path: '/career/resume', icon: FileText, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { title: 'Skill Gap Analyzer', desc: 'Compare your current skills against target industry roles (e.g., AI Engineer, Data Scientist, Full Stack Dev).', path: '/career/skills', icon: Target, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { title: 'Mock Interview Prep', desc: 'Practice role-specific technical and HR interview questions with instant AI rationale feedback.', path: '/career/interview', icon: Mic, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Career Guidance Hub</h1>
        <p className="text-sm text-slate-400">Bridge your academic achievements into industry career readiness</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {careerTools.map((t) => {
          const Icon = t.icon;
          return (
            <div
              key={t.title}
              onClick={() => navigate(t.path)}
              className="bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-3xl p-6 cursor-pointer flex flex-col justify-between transition-all duration-200 group hover:-translate-y-1"
            >
              <div>
                <div className={`h-12 w-12 rounded-2xl ${t.bg} ${t.color} flex items-center justify-center mb-5`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{t.title}</h3>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">{t.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center space-x-1 text-xs font-semibold text-cyan-400 group-hover:translate-x-1 transition-transform">
                <span>Launch Tool</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CareerPage;
