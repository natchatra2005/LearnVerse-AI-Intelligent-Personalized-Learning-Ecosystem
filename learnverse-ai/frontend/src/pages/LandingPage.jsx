import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  BookOpen,
  Bot,
  Brain,
  Layers,
  Award,
  BarChart3,
  Briefcase,
  Mic,
  ArrowRight,
  CheckCircle2,
  Users
} from 'lucide-react';

export const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Bot,
      title: 'RAG-Powered AI Tutor',
      description: 'Interact with an intelligent tutor grounded strictly in your uploaded course materials and lecture slides.'
    },
    {
      icon: Brain,
      title: 'Smart Notes Generator',
      description: 'Generate structured revision notes, exam points, definitions, and key takeaways in seconds.'
    },
    {
      icon: Layers,
      title: 'Interactive Flashcards',
      description: 'Auto-generate topic flashcards with interactive flip animations and review tracking.'
    },
    {
      icon: Award,
      title: 'Adaptive Quizzes',
      description: 'Test your understanding with custom AI-generated MCQs and receive immediate topic breakdown.'
    },
    {
      icon: BarChart3,
      title: 'Personalized Recommendations',
      description: 'Identify your weak topics automatically and get tailored action steps to bridge learning gaps.'
    },
    {
      icon: Mic,
      title: 'Voice Assistant',
      description: 'Hands-free learning via speech-to-text queries and natural voice responses.'
    },
    {
      icon: Briefcase,
      title: 'Career Guidance Hub',
      description: 'Analyze your resume, identify skill gaps for your target job role, and practice mock interviews.'
    },
    {
      icon: Users,
      title: 'Collaborative Groups',
      description: 'Form study circles, share learning notes, and compete on gamified leaderboards.'
    }
  ];

  const workflowSteps = [
    { step: '01', title: 'Upload Materials', desc: 'Upload PDF course notes, textbooks, or slides to build your knowledge base.' },
    { step: '02', title: 'Learn with AI', desc: 'Chat with the RAG tutor, generate exam notes, and listen to voice explanations.' },
    { step: '03', title: 'Practice & Test', desc: 'Attempt adaptive quizzes and interactive flashcard sets to test retention.' },
    { step: '04', title: 'Analyze & Recommend', desc: 'Receive topic mastery ratings (Weak, Moderate, Strong) and direct revision links.' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Sparkles className="h-6 w-6 text-slate-950 font-bold" />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">
            LearnVerse <span className="text-cyan-400 font-extrabold">AI</span>
          </span>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
          <button onClick={() => navigate('/features')} className="hover:text-cyan-400 transition-colors">Features</button>
          <button onClick={() => navigate('/about')} className="hover:text-cyan-400 transition-colors">About</button>
          <button onClick={() => navigate('/contact')} className="hover:text-cyan-400 transition-colors">Contact</button>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/login')}
            className="px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
          >
            Login
          </button>
          <button
            onClick={() => navigate('/register')}
            className="px-5 py-2.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 rounded-xl shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5"
          >
            Get Started Free
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-28 px-6 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-8">
          <Sparkles className="h-4 w-4" />
          <span>Next-Generation AI Education Platform</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto">
          Learn Smarter. <br />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
            Learn Your Way.
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          An intelligent personalized learning ecosystem powered by artificial intelligence. Upload course materials, chat with your RAG tutor, generate exam notes, master weak topics, and accelerate your career.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate('/register')}
            className="w-full sm:w-auto px-8 py-4 text-base font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 rounded-2xl shadow-xl shadow-cyan-500/25 flex items-center justify-center space-x-3 transition-all transform hover:-translate-y-1"
          >
            <span>Start Learning Now</span>
            <ArrowRight className="h-5 w-5" />
          </button>
          <button
            onClick={() => navigate('/login')}
            className="w-full sm:w-auto px-8 py-4 text-base font-bold text-slate-200 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-2xl transition-all"
          >
            Sign In to Account
          </button>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-slate-900/60 border-y border-slate-800/80 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white tracking-tight">The Central Learning Cycle</h2>
            <p className="text-slate-400 mt-2">Upload → Learn → Practice → Analyze → Recommend → Improve</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {workflowSteps.map((s) => (
              <div key={s.step} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative">
                <span className="text-4xl font-extrabold text-cyan-500/20">{s.step}</span>
                <h3 className="text-lg font-bold text-white mt-2">{s.title}</h3>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Everything You Need for Academic Excellence</h2>
          <p className="text-slate-400 mt-3 max-w-xl mx-auto">A unified ecosystem connecting study materials, AI tutoring, adaptive testing, and career preparation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="bg-slate-900/80 border border-slate-800/80 hover:border-cyan-500/40 rounded-2xl p-6 transition-all duration-300 group hover:-translate-y-1">
                <div className="h-12 w-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Footer Section */}
      <footer className="bg-slate-950 border-t border-slate-800 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-lg bg-cyan-500 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-slate-950 font-bold" />
            </div>
            <span className="font-bold text-lg text-white">LearnVerse AI</span>
          </div>

          <div className="flex items-center space-x-6 text-sm text-slate-400">
            <button onClick={() => navigate('/about')} className="hover:text-white">About</button>
            <button onClick={() => navigate('/features')} className="hover:text-white">Features</button>
            <button onClick={() => navigate('/contact')} className="hover:text-white">Contact</button>
            <button onClick={() => navigate('/login')} className="hover:text-white">Student Portal</button>
          </div>

          <p className="text-xs text-slate-500">© 2026 LearnVerse AI Ecosystem. Academic & Research Project.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
