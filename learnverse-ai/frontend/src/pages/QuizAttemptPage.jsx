import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { quizAPI } from '../services/api';
import {
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const QuizAttemptPage = () => {
  const { courseId, quizId } = useParams();
  const navigate = useNavigate();

  const [questions] = useState([
    {
      id: 'q1',
      question: 'Which of the following describes the main goal of Stemming in NLP?',
      options: [
        'A. To increase vocabulary size by adding suffixes',
        'B. To strip word affixes and reduce words to base root forms',
        'C. To translate sentences from English to French',
        'D. To generate synthetic training samples'
      ],
      correctAnswer: 'B. To strip word affixes and reduce words to base root forms',
      topic: 'Stemming Algorithms',
      explanation: 'Stemming truncates prefixes/suffixes using rules to map inflected words to a common root stem.'
    },
    {
      id: 'q2',
      question: 'What is a primary advantage of Lemmatization over Stemming?',
      options: [
        'A. Lemmatization always produces valid dictionary words',
        'B. Lemmatization requires zero POS tag knowledge',
        'C. Lemmatization runs 100x faster than Stemming',
        'D. Lemmatization removes punctuation automatically'
      ],
      correctAnswer: 'A. Lemmatization always produces valid dictionary words',
      topic: 'Morphology',
      explanation: 'Lemmatization uses morphological analysis and dictionary lookups to guarantee valid words.'
    },
    {
      id: 'q3',
      question: 'An N-Gram with N=2 is formally known as a:',
      options: ['A. Unigram', 'B. Bigram', 'C. Trigram', 'D. Quadrigram'],
      correctAnswer: 'B. Bigram',
      topic: 'N-Grams',
      explanation: 'A 2-gram or Bigram consists of two consecutive tokens (e.g., "Natural Language").'
    },
    {
      id: 'q4',
      question: 'Which component of TF-IDF down-weights high frequency common words across documents?',
      options: ['A. Term Frequency (TF)', 'B. Inverse Document Frequency (IDF)', 'C. Cosine Distance', 'D. Euclidean Norm'],
      correctAnswer: 'B. Inverse Document Frequency (IDF)',
      topic: 'TF-IDF',
      explanation: 'IDF assigns lower weight to terms that appear frequently in many documents in the corpus.'
    },
    {
      id: 'q5',
      question: 'Which Python NLTK class is widely used for rule-based stemming?',
      options: ['A. WordNetLemmatizer', 'B. PorterStemmer', 'C. CountVectorizer', 'D. SentimentIntensityAnalyzer'],
      correctAnswer: 'B. PorterStemmer',
      topic: 'Stemming Algorithms',
      explanation: 'PorterStemmer is the classic algorithmic stemmer provided by NLTK.'
    }
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState(null);

  const handleSelectOption = (option) => {
    if (submitted) return;
    setUserAnswers({ ...userAnswers, [currentIndex]: option });
  };

  const handleSubmit = async () => {
    if (Object.keys(userAnswers).length < questions.length) {
      if (!window.confirm('You have unanswered questions. Are you sure you want to submit?')) return;
    }

    let correct = 0;
    const topicScores = {};

    questions.forEach((q, idx) => {
      const isCorrect = userAnswers[idx] === q.correctAnswer;
      if (isCorrect) correct++;

      if (!topicScores[q.topic]) topicScores[q.topic] = { total: 0, correct: 0 };
      topicScores[q.topic].total += 1;
      if (isCorrect) topicScores[q.topic].correct += 1;
    });

    const scorePercentage = Math.round((correct / questions.length) * 100);

    const calculatedResults = {
      totalQuestions: questions.length,
      correctAnswers: correct,
      incorrectAnswers: questions.length - correct,
      scorePercentage,
      topicPerformance: Object.keys(topicScores).map((tp) => {
        const acc = Math.round((topicScores[tp].correct / topicScores[tp].total) * 100);
        return {
          topic: tp,
          accuracy: acc,
          masteryLevel: acc >= 75 ? 'Strong' : acc >= 50 ? 'Moderate' : 'Weak'
        };
      })
    };

    setResults(calculatedResults);
    setSubmitted(true);

    try {
      await quizAPI.submitQuiz(quizId, {
        answers: userAnswers,
        scorePercentage
      });
    } catch (err) {
      console.log('Quiz score submitted locally');
    }
  };

  const currentQ = questions[currentIndex];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Bar Progress */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex items-center justify-between shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
            <HelpCircle className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">
              {submitted ? 'Quiz Attempt Results' : `Question ${currentIndex + 1} of ${questions.length}`}
            </h2>
            <p className="text-xs text-slate-400">
              {submitted ? 'Review your score & topic breakdowns below' : 'Select one answer for each question'}
            </p>
          </div>
        </div>

        {!submitted ? (
          <button
            onClick={handleSubmit}
            className="px-5 py-2.5 bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-bold rounded-xl text-xs shadow-lg"
          >
            Submit Quiz
          </button>
        ) : (
          <button
            onClick={() => navigate(`/courses/${courseId}/results`)}
            className="px-5 py-2.5 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-xl text-xs flex items-center space-x-2"
          >
            <span>View Full Results</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Submitted Results Summary Screen */}
      {submitted && results && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Score Summary</span>
            <h3 className="text-5xl font-extrabold text-white">{results.scorePercentage}%</h3>
            <p className="text-sm text-slate-400">
              You correctly answered {results.correctAnswers} out of {results.totalQuestions} questions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-y border-slate-800 py-6">
            {results.topicPerformance.map((tp) => (
              <div key={tp.topic} className="bg-slate-950 p-4 rounded-xl border border-slate-800/80">
                <span className="text-xs font-semibold text-slate-400">{tp.topic}</span>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-lg font-bold text-white">{tp.accuracy}%</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      tp.masteryLevel === 'Strong'
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : tp.masteryLevel === 'Moderate'
                        ? 'bg-amber-500/10 text-amber-400'
                        : 'bg-red-500/10 text-red-400'
                    }`}
                  >
                    {tp.masteryLevel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Question Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <span className="px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-semibold">
            Topic: {currentQ.topic}
          </span>
          <span className="text-xs text-slate-500">Q{currentIndex + 1}</span>
        </div>

        <h3 className="text-xl font-bold text-white leading-relaxed">{currentQ.question}</h3>

        <div className="space-y-3">
          {currentQ.options.map((opt) => {
            const isSelected = userAnswers[currentIndex] === opt;
            const isCorrectAnswer = opt === currentQ.correctAnswer;

            let borderStyle = 'border-slate-800 hover:border-cyan-500/40 bg-slate-950 text-slate-200';

            if (submitted) {
              if (isCorrectAnswer) {
                borderStyle = 'border-emerald-500 bg-emerald-500/10 text-emerald-300 font-semibold';
              } else if (isSelected && !isCorrectAnswer) {
                borderStyle = 'border-red-500 bg-red-500/10 text-red-300';
              }
            } else if (isSelected) {
              borderStyle = 'border-cyan-400 bg-cyan-500/10 text-cyan-300 font-semibold';
            }

            return (
              <div
                key={opt}
                onClick={() => handleSelectOption(opt)}
                className={`p-4 rounded-2xl border text-sm cursor-pointer transition-all ${borderStyle}`}
              >
                {opt}
              </div>
            );
          })}
        </div>

        {/* Explanation shown ONLY after submit */}
        {submitted && (
          <div className="p-4 bg-slate-950 border border-cyan-500/20 rounded-2xl text-xs text-cyan-300 space-y-1">
            <span className="font-bold uppercase tracking-wider block text-cyan-400">Answer Explanation</span>
            <p className="leading-relaxed">{currentQ.explanation}</p>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          disabled={currentIndex === 0}
          className="px-4 py-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold flex items-center space-x-2 disabled:opacity-50"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Previous Question</span>
        </button>

        <div className="flex items-center space-x-2">
          {questions.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-8 w-8 rounded-lg text-xs font-bold transition-colors ${
                currentIndex === idx
                  ? 'bg-cyan-500 text-slate-950'
                  : userAnswers[idx]
                  ? 'bg-slate-800 text-cyan-400 border border-cyan-500/30'
                  : 'bg-slate-950 text-slate-500 border border-slate-800'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        <button
          onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
          disabled={currentIndex === questions.length - 1}
          className="px-4 py-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold flex items-center space-x-2 disabled:opacity-50"
        >
          <span>Next Question</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default QuizAttemptPage;
