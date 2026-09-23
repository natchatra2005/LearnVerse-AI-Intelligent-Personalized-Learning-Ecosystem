import React from 'react';
import { HelpCircle, BookOpen, Bot, FileText, ShieldAlert } from 'lucide-react';

export const HelpPage = () => {
  const faqs = [
    {
      q: 'How does the RAG AI Tutor ground its answers?',
      a: 'When you upload a PDF, LearnVerse extracts the text, divides it into semantic chunks, generates vector embeddings, and stores them in ChromaDB. When you ask a question, only chunks matching your user ID and course ID are retrieved and sent to Google Gemini for answer generation with source page citations.'
    },
    {
      q: 'How are weak topics identified?',
      a: 'The personalized learning engine evaluates your quiz attempts. Topics with accuracy < 50% are classified as Weak, 50-74% as Moderate, and >= 75% as Strong.'
    },
    {
      q: 'Can other students see my uploaded study PDFs?',
      a: 'No. All document uploads and vector stores enforce strict multi-tenant isolation filtered by user_id and course_id.'
    }
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Help & Frequently Asked Questions</h1>
        <p className="text-sm text-slate-400">User guide, architecture explanations & support</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6">
        {faqs.map((faq, idx) => (
          <div key={idx} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-2">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-cyan-400 shrink-0" />
              <span>{faq.q}</span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed pl-6">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HelpPage;
