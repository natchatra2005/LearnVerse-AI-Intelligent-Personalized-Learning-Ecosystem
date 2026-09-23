import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { flashcardAPI } from '../services/api';
import {
  Layers,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  CheckCircle2,
  AlertCircle,
  Shuffle
} from 'lucide-react';

export const FlashcardsPage = () => {
  const { courseId } = useParams();
  const [cards, setCards] = useState([
    {
      id: 'fc-1',
      question: 'What is Stemming in NLP?',
      answer: 'Stemming is the process of stripping suffixes/prefixes to reduce words to a base form (e.g., "running" -> "run").',
      topic: 'Stemming',
      difficulty: 'Easy'
    },
    {
      id: 'fc-2',
      question: 'How does Lemmatization differ from Stemming?',
      answer: 'Lemmatization uses a dictionary vocabulary and POS analysis to ensure the returned root is a valid word.',
      topic: 'Morphology',
      difficulty: 'Medium'
    },
    {
      id: 'fc-3',
      question: 'What is an N-Gram in text processing?',
      answer: 'An N-Gram is a contiguous sequence of N items (words or characters) extracted from a given sample of text.',
      topic: 'N-Grams',
      difficulty: 'Easy'
    },
    {
      id: 'fc-4',
      question: 'What is TF-IDF?',
      answer: 'Term Frequency-Inverse Document Frequency reflects how important a word is to a document within a corpus.',
      topic: 'TF-IDF',
      difficulty: 'Hard'
    }
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownCards, setKnownCards] = useState([]);
  const [reviewCards, setReviewCards] = useState([]);
  const [loading, setLoading] = useState(false);

  const currentCard = cards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIndex(0);
  };

  const markKnown = () => {
    if (currentCard && !knownCards.includes(currentCard.id)) {
      setKnownCards([...knownCards, currentCard.id]);
    }
    handleNext();
  };

  const markReview = () => {
    if (currentCard && !reviewCards.includes(currentCard.id)) {
      setReviewCards([...reviewCards, currentCard.id]);
    }
    handleNext();
  };

  const handleGenerateMore = async () => {
    setLoading(true);
    try {
      const res = await flashcardAPI.generateFlashcards(courseId, { count: 5 });
      setCards([...cards, ...res.data]);
    } catch (err) {
      console.log('Flashcards generation fallback');
      const generated = [
        {
          id: `fc-gen-${Date.now()}-1`,
          question: 'What is Stop Word Removal?',
          answer: 'Filtering out common high-frequency words (e.g. "is", "the") that carry little unique semantic meaning.',
          topic: 'Preprocessing',
          difficulty: 'Easy'
        },
        {
          id: `fc-gen-${Date.now()}-2`,
          question: 'What is Tokenization?',
          answer: 'The process of breaking down a text sequence into smaller units called tokens (words, phrases, or symbols).',
          topic: 'Tokenization',
          difficulty: 'Easy'
        }
      ];
      setCards([...cards, ...generated]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header Toolbar */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Interactive Flashcards</h2>
            <p className="text-xs text-slate-400">
              Card {currentIndex + 1} of {cards.length} • Mastered: {knownCards.length}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleShuffle}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold flex items-center space-x-1.5"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>Shuffle</span>
          </button>
          <button
            onClick={handleGenerateMore}
            disabled={loading}
            className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-xl text-xs shadow-lg flex items-center space-x-1.5"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{loading ? 'Generating...' : 'Auto-Generate Deck'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Flip Card */}
      {cards.length > 0 && currentCard && (
        <div className="perspective-1000">
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className={`min-h-[320px] bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 hover:border-cyan-500/50 rounded-3xl p-8 md:p-12 cursor-pointer shadow-2xl flex flex-col justify-between transition-all duration-500 transform ${
              isFlipped ? 'rotate-y-180 bg-slate-950' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-xs font-semibold">
                Topic: {currentCard.topic}
              </span>
              <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                <RotateCw className="h-3.5 w-3.5" /> Click to Flip Card
              </span>
            </div>

            <div className="py-8 text-center my-auto">
              {!isFlipped ? (
                <div>
                  <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-3 block">
                    Question
                  </span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-snug">
                    {currentCard.question}
                  </h3>
                </div>
              ) : (
                <div>
                  <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-3 block">
                    Answer Explanation
                  </span>
                  <p className="text-xl font-medium text-slate-200 leading-relaxed">
                    {currentCard.answer}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-800/80 pt-4">
              <span>Difficulty: {currentCard.difficulty}</span>
              <span>{isFlipped ? 'Showing Answer' : 'Showing Question'}</span>
            </div>
          </div>
        </div>
      )}

      {/* Card Controls & Mastery Marking */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handlePrev}
          className="p-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 rounded-2xl flex items-center space-x-2 text-sm font-semibold"
        >
          <ChevronLeft className="h-5 w-5" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        <div className="flex items-center space-x-3">
          <button
            onClick={markReview}
            className="px-4 py-2.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 hover:bg-amber-500/20 rounded-xl text-xs font-bold flex items-center space-x-1.5"
          >
            <AlertCircle className="h-4 w-4" />
            <span>Review Again</span>
          </button>

          <button
            onClick={markKnown}
            className="px-4 py-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 rounded-xl text-xs font-bold flex items-center space-x-1.5"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Known / Mastered</span>
          </button>
        </div>

        <button
          onClick={handleNext}
          className="p-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 rounded-2xl flex items-center space-x-2 text-sm font-semibold"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default FlashcardsPage;
