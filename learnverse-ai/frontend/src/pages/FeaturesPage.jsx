import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, StickyNote, Layers, HelpCircle, BarChart3, Mic, Users, Briefcase, ArrowLeft } from 'lucide-react';

export const FeaturesPage = () => {
  const navigate = useNavigate();

  const featureList = [
    { icon: Bot, title: 'RAG-Based AI Tutor', desc: 'Queries your PDFs using sentence embeddings and ChromaDB vector retrieval with explicit page citations.' },
    { icon: StickyNote, title: 'Smart Notes Generator', desc: 'Creates structured Detailed, Revision, Key Points, and Exam Notes directly from document summaries.' },
    { icon: Layers, title: 'Flashcards Engine', desc: 'Generates interactive flip-cards with spaced repetition and mastery categorization.' },
    { icon: HelpCircle, title: 'Adaptive MCQ Quizzes', desc: 'Validates and serves AI-generated multiple choice questions with detailed rationale explanations.' },
    { icon: BarChart3, title: 'Personalized Recommendations', desc: 'Automatically flags weak topics (<50% accuracy) and links directly to revision resources.' },
    { icon: Mic, title: 'Voice Tutor Assistant', desc: 'Supports speech-to-text queries and spoken audio responses using browser Web Speech API.' },
    { icon: Users, title: 'Study Groups & Leaderboards', desc: 'Collaborate with peers, share learning notes, and earn activity streak rewards.' },
    { icon: Briefcase, title: 'Career Guidance Hub', desc: 'AI resume analyzer, target role skill gap analysis, and interactive mock interview simulator.' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-12">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-sm font-semibold text-slate-400 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Landing Page</span>
        </button>

        <div className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold text-white">Platform Features</h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Discover the comprehensive suite of AI tools integrated into the LearnVerse ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featureList.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex space-x-4">
                <div className="h-12 w-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{f.title}</h3>
                  <p className="text-sm text-slate-400 mt-1 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FeaturesPage;
