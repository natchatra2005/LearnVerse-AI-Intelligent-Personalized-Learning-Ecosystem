import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Sparkles, StickyNote, Bot, Layers, HelpCircle, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';

export const RecommendationsPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const recommendations = [
    {
      id: 'rec-1',
      topic: 'Stemming Algorithms',
      score: 40,
      classification: 'Weak (<50%)',
      reasoning: 'Your quiz accuracy on Stemming is 40% across your last 2 assessment attempts.',
      actionText: 'Revise Stemming algorithms before attempting advanced morphology questions.',
      links: [
        { label: 'Open AI Notes', path: `/courses/${courseId}/notes`, icon: StickyNote, color: 'text-yellow-400' },
        { label: 'Ask AI Tutor', path: `/courses/${courseId}/tutor`, icon: Bot, color: 'text-cyan-400' },
        { label: 'Review Flashcards', path: `/courses/${courseId}/flashcards`, icon: Layers, color: 'text-blue-400' },
        { label: 'Retake Quiz', path: `/courses/${courseId}/quizzes`, icon: HelpCircle, color: 'text-purple-400' }
      ]
    },
    {
      id: 'rec-2',
      topic: 'Lemmatization vs Stemming',
      score: 55,
      classification: 'Moderate (50%–74%)',
      reasoning: 'Scored 55% on comparative distinction between WordNet lemmatizer and Porter stemmer.',
      actionText: 'Review POS tag constraints and dictionary lookup mechanics.',
      links: [
        { label: 'Open AI Notes', path: `/courses/${courseId}/notes`, icon: StickyNote, color: 'text-yellow-400' },
        { label: 'Ask AI Tutor', path: `/courses/${courseId}/tutor`, icon: Bot, color: 'text-cyan-400' }
      ]
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/40 border border-slate-800 rounded-3xl p-6 md:p-8">
        <div className="flex items-center space-x-3 mb-2">
          <Sparkles className="h-6 w-6 text-amber-400" />
          <h1 className="text-2xl font-extrabold text-white">Explainable Recommendation Engine</h1>
        </div>
        <p className="text-sm text-slate-400 max-w-2xl">
          Adaptive learning recommendations calculated directly from your recorded quiz attempts and topic accuracy.
        </p>
      </div>

      {/* Recommendations Feed */}
      <div className="space-y-6">
        {recommendations.map((rec) => (
          <div key={rec.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-400 rounded-full text-xs font-semibold">
                  Status: {rec.classification}
                </span>
                <h3 className="text-xl font-bold text-white mt-2">{rec.topic}</h3>
                <p className="text-xs text-slate-400 mt-1">{rec.reasoning}</p>
              </div>

              <div className="text-right">
                <span className="text-2xl font-black text-amber-400">{rec.score}%</span>
                <span className="text-xs text-slate-500 block">Topic Accuracy</span>
              </div>
            </div>

            {/* Action Statement */}
            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-xs text-amber-300 font-medium">
              💡 {rec.actionText}
            </div>

            {/* Direct Links */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Direct Learning Resource Links</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {rec.links.map((lnk) => {
                  const Icon = lnk.icon;
                  return (
                    <button
                      key={lnk.label}
                      onClick={() => navigate(lnk.path)}
                      className="p-4 bg-slate-950 border border-slate-800 hover:border-cyan-500/40 rounded-2xl flex items-center justify-between text-xs font-semibold text-slate-200 hover:text-cyan-400 transition-all group"
                    >
                      <div className="flex items-center space-x-2">
                        <Icon className={`h-4 w-4 ${lnk.color}`} />
                        <span>{lnk.label}</span>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendationsPage;
