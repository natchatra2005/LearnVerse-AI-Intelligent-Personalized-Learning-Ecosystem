import React from 'react';
import { useOutletContext, useNavigate, useParams } from 'react-router-dom';
import {
  FileText,
  Bot,
  StickyNote,
  Layers,
  HelpCircle,
  BarChart3,
  Sparkles,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

export const CourseOverviewPage = () => {
  const { course } = useOutletContext();
  const navigate = useNavigate();
  const { courseId } = useParams();

  const quickActions = [
    { title: 'Learning Materials', desc: 'Upload PDFs & manage course documents', icon: FileText, path: `/courses/${courseId}/materials`, color: 'text-red-400', bg: 'bg-red-500/10' },
    { title: 'RAG AI Tutor', desc: 'Ask questions directly from your materials', icon: Bot, path: `/courses/${courseId}/tutor`, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { title: 'Generate Notes', desc: 'Summary, key points & exam revision notes', icon: StickyNote, path: `/courses/${courseId}/notes`, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
    { title: 'Interactive Flashcards', desc: 'Flip cards & review study terms', icon: Layers, path: `/courses/${courseId}/flashcards`, color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { title: 'Adaptive Quizzes', desc: 'Generate & take AI MCQ assessments', icon: HelpCircle, path: `/courses/${courseId}/quizzes`, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { title: 'Personalized Recommendations', desc: 'Identify weak topics & smart study paths', icon: Sparkles, path: `/courses/${courseId}/recommendations`, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  ];

  return (
    <div className="space-y-8">
      {/* Course Summary Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8">
        <div className="max-w-3xl space-y-4">
          <h2 className="text-xl font-bold text-white">Course Syllabus & Ecosystem</h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            {course?.description || 'Learn fundamental NLP concepts, text pre-processing, stemming, and language models.'}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <div className="flex items-center space-x-2 text-xs text-slate-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <CheckCircle className="h-4 w-4 text-cyan-400" />
              <span>RAG Vector Search Active</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-slate-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <CheckCircle className="h-4 w-4 text-cyan-400" />
              <span>Ground Truth Protection</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Action Grid */}
      <div>
        <h3 className="text-lg font-bold text-white mb-4">Course Modules & Tools</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((act) => {
            const Icon = act.icon;
            return (
              <div
                key={act.title}
                onClick={() => navigate(act.path)}
                className="bg-slate-900 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 cursor-pointer flex flex-col justify-between transition-all duration-200 group hover:-translate-y-1"
              >
                <div>
                  <div className={`h-12 w-12 rounded-xl ${act.bg} ${act.color} flex items-center justify-center mb-4`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {act.title}
                  </h4>
                  <p className="text-sm text-slate-400 mt-2">{act.desc}</p>
                </div>

                <div className="mt-6 flex items-center space-x-1 text-xs font-semibold text-cyan-400 group-hover:translate-x-1 transition-transform">
                  <span>Open Tool</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CourseOverviewPage;
