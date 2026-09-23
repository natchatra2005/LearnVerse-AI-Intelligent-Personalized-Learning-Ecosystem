import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Award, CheckCircle2, AlertTriangle, Sparkles, ArrowRight } from 'lucide-react';

export const QuizResultsPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const results = {
    score: 72,
    totalQuestions: 10,
    correct: 7,
    incorrect: 3,
    attemptedAt: '2026-09-22',
    topicBreakdown: [
      { topic: 'Tokenization & Normalization', score: 90, mastery: 'Strong' },
      { topic: 'N-Gram Language Models', score: 85, mastery: 'Strong' },
      { topic: 'Lemmatization vs Stemming', score: 55, mastery: 'Moderate' },
      { topic: 'Stemming Algorithms', score: 40, mastery: 'Weak' }
    ],
    recommendedTopics: ['Stemming Algorithms', 'Lemmatization vs Stemming']
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-4 shadow-xl">
        <div className="h-16 w-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto">
          <Award className="h-8 w-8" />
        </div>
        <h1 className="text-3xl font-extrabold text-white">Quiz Score & Breakdown</h1>
        <div className="text-5xl font-black text-cyan-400">{results.score}%</div>
        <p className="text-sm text-slate-400">
          {results.correct} Correct Answers • {results.incorrect} Incorrect Answers • Attempted on {results.attemptedAt}
        </p>
      </div>

      {/* Topic Mastery breakdown */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-xl">
        <h3 className="text-lg font-bold text-white">Topic-Wise Performance</h3>

        <div className="space-y-4">
          {results.topicBreakdown.map((tb) => (
            <div key={tb.topic} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-sm font-semibold">
                <span className="text-white">{tb.topic}</span>
                <span
                  className={`px-3 py-0.5 rounded-full text-xs font-bold ${
                    tb.mastery === 'Strong'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : tb.mastery === 'Moderate'
                      ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}
                >
                  {tb.mastery} ({tb.score}%)
                </span>
              </div>

              <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    tb.mastery === 'Strong' ? 'bg-emerald-400' : tb.mastery === 'Moderate' ? 'bg-amber-400' : 'bg-red-400'
                  }`}
                  style={{ width: `${tb.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Next Step Banner */}
      <div className="bg-gradient-to-r from-amber-950/30 via-slate-900 to-slate-900 border border-amber-500/30 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <Sparkles className="h-6 w-6 text-amber-400 shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-white">Personalized Next Action</h4>
            <p className="text-xs text-slate-400">
              Revise Stemming Algorithms before attempting advanced morphology questions.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate(`/courses/${courseId}/recommendations`)}
          className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs flex items-center space-x-1.5 shrink-0"
        >
          <span>View Recommendations</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default QuizResultsPage;
