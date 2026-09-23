import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Brain, Target, ShieldCheck, Award, ArrowLeft } from 'lucide-react';

export const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      <div className="max-w-5xl mx-auto space-y-12">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-sm font-semibold text-slate-400 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Landing Page</span>
        </button>

        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase">
            <Sparkles className="h-4 w-4" />
            <span>Academic AI & Data Science Capstone</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">About LearnVerse AI</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            An intelligent, personalized learning ecosystem designed to revolutionize how students interact with course literature, practice assessments, and prepare for AI & software engineering careers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <Target className="h-8 w-8 text-cyan-400 mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">Our Mission</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Bridge learning gaps through Retrieval-Augmented Generation (RAG) and explainable performance analytics.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <Brain className="h-8 w-8 text-blue-400 mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">Ground Truth AI</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Eliminate AI hallucinations by constraining tutor responses strictly to verified uploaded course PDFs.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <ShieldCheck className="h-8 w-8 text-indigo-400 mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">Data Isolation</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Strict multi-tenant security ensuring student study documents and vectors remain strictly isolated.
            </p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-4">
          <h2 className="text-2xl font-bold text-white">Ready to transform your studying?</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Create your account today and experience AI-driven personalized learning.
          </p>
          <button
            onClick={() => navigate('/register')}
            className="px-6 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-xl shadow-lg shadow-cyan-500/20"
          >
            Get Started Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
