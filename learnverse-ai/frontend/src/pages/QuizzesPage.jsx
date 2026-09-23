import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { quizAPI } from '../services/api';
import { HelpCircle, Sparkles, Award, Play, CheckCircle } from 'lucide-react';

export const QuizzesPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [quizzes, setQuizzes] = useState([
    {
      id: 'quiz-101',
      title: 'NLP Unit 1 Practice Assessment',
      topic: 'Text Preprocessing & Normalization',
      questionCount: 5,
      difficulty: 'Medium',
      attemptsCount: 1,
      lastScore: 70,
      createdAt: '2026-09-21'
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [topic, setTopic] = useState('Stemming & Lemmatization');
  const [numQuestions, setNumQuestions] = useState(5);
  const [difficulty, setDifficulty] = useState('Medium');

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await quizAPI.generateQuiz(courseId, {
        topic,
        count: parseInt(numQuestions),
        difficulty
      });
      const newQuiz = res.data || {
        id: `quiz-${Date.now()}`,
        title: `${topic} Quiz`,
        topic,
        questionCount: numQuestions,
        difficulty,
        attemptsCount: 0,
        lastScore: null,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setQuizzes([newQuiz, ...quizzes]);
      navigate(`/courses/${courseId}/quizzes/${newQuiz.id}`);
    } catch (err) {
      console.log('Quiz generation fallback route');
      const newQuizId = `quiz-${Date.now()}`;
      const mockQuiz = {
        id: newQuizId,
        title: `${topic} Quiz`,
        topic,
        questionCount: numQuestions,
        difficulty,
        attemptsCount: 0,
        lastScore: null,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setQuizzes([mockQuiz, ...quizzes]);
      navigate(`/courses/${courseId}/quizzes/${newQuizId}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Quiz Generator */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl">
        <div className="flex items-center space-x-3 mb-6">
          <div className="h-10 w-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
            <HelpCircle className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Generate Adaptive AI Quiz</h2>
            <p className="text-sm text-slate-400">Configure questions generated from your study PDF materials</p>
          </div>
        </div>

        <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Topic Focus</label>
            <input
              type="text"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Stemming, N-Grams, Lemmatization"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Number of Questions</label>
            <select
              value={numQuestions}
              onChange={(e) => setNumQuestions(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            >
              <option value={5}>5 Questions</option>
              <option value={10}>10 Questions</option>
              <option value={15}>15 Questions</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Difficulty</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-500"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div className="md:col-span-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 text-slate-950 font-bold rounded-xl shadow-lg flex items-center justify-center space-x-2"
            >
              <Sparkles className="h-4 w-4" />
              <span>{loading ? 'Generating Validated MCQ Quiz...' : 'Generate & Start Quiz'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Available Quizzes & History */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white">Course Quizzes & Assessments</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-full text-xs font-semibold">
                    {quiz.difficulty} Difficulty
                  </span>
                  <span className="text-xs text-slate-500">{quiz.createdAt}</span>
                </div>
                <h4 className="text-lg font-bold text-white mt-2">{quiz.title}</h4>
                <p className="text-xs text-slate-400 mt-1">Topic: {quiz.topic}</p>

                <div className="mt-4 flex items-center space-x-4 text-xs font-semibold text-slate-300">
                  <span>{quiz.questionCount} MCQ Questions</span>
                  <span>•</span>
                  <span>Score: {quiz.lastScore !== null ? `${quiz.lastScore}%` : 'Not Attempted'}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => navigate(`/courses/${courseId}/quizzes/${quiz.id}`)}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-xl text-xs flex items-center space-x-1.5"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>Attempt Quiz</span>
                </button>

                {quiz.lastScore !== null && (
                  <button
                    onClick={() => navigate(`/courses/${courseId}/results`)}
                    className="text-xs text-cyan-400 font-semibold hover:underline"
                  >
                    View Score Breakdown
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizzesPage;
