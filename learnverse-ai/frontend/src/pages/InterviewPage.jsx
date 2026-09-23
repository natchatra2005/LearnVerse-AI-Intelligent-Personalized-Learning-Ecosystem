import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, Sparkles, ArrowLeft, Send } from 'lucide-react';

export const InterviewPage = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('AI / ML Engineer');
  const [type, setType] = useState('Technical');
  const [difficulty, setDifficulty] = useState('Medium');

  const [questions, setQuestions] = useState([
    {
      id: 'q1',
      question: 'How do you prevent overfitting when fine-tuning a transformer model on a small domain dataset?',
      userAnswer: '',
      aiFeedback: null
    },
    {
      id: 'q2',
      question: 'Explain the difference between vector similarity search using Cosine distance vs Euclidean L2 distance.',
      userAnswer: '',
      aiFeedback: null
    }
  ]);

  const handleEvaluate = (index) => {
    const q = questions[index];
    if (!q.userAnswer.trim()) return;

    const feedback = `Good answer! You mentioned core principles. To improve, explicitly mention LoRA (Low-Rank Adaptation) and weight decay for regularization. Note: AI feedback provides practice recommendations and is not a hiring guarantee.`;

    const updated = [...questions];
    updated[index].aiFeedback = feedback;
    setQuestions(updated);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button
        onClick={() => navigate('/career')}
        className="flex items-center space-x-2 text-sm font-semibold text-slate-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Career Hub</span>
      </button>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold">
            <Mic className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Mock Interview Simulator</h1>
            <p className="text-sm text-slate-400">Practice Technical & HR interview questions with instant AI rationale feedback</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-y border-slate-800 py-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Target Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100"
            >
              <option value="AI / ML Engineer">AI / ML Engineer</option>
              <option value="Data Scientist">Data Scientist</option>
              <option value="Software Engineer">Software Engineer</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Interview Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100"
            >
              <option value="Technical">Technical Interview</option>
              <option value="HR">HR & Behavioral</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Difficulty</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100"
            >
              <option value="Easy">Junior / Entry</option>
              <option value="Medium">Intermediate</option>
              <option value="Hard">Senior Level</option>
            </select>
          </div>
        </div>

        {/* Question Feed */}
        <div className="space-y-6">
          {questions.map((q, idx) => (
            <div key={q.id} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
              <span className="text-xs font-bold text-cyan-400 uppercase">Question {idx + 1}</span>
              <h3 className="text-base font-bold text-white">{q.question}</h3>

              <textarea
                rows={3}
                value={q.userAnswer}
                onChange={(e) => {
                  const updated = [...questions];
                  updated[idx].userAnswer = e.target.value;
                  setQuestions(updated);
                }}
                placeholder="Type your response here..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
              ></textarea>

              <button
                onClick={() => handleEvaluate(idx)}
                className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-xl text-xs flex items-center space-x-1.5"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Evaluate Response</span>
              </button>

              {q.aiFeedback && (
                <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-xs text-cyan-300 space-y-1">
                  <span className="font-bold uppercase tracking-wider block text-cyan-400">AI Feedback & Rationale</span>
                  <p>{q.aiFeedback}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InterviewPage;
