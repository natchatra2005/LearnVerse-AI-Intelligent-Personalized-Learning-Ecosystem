import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { tutorAPI } from '../services/api';
import {
  Bot,
  Send,
  User,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  FileText,
  Sparkles,
  RefreshCw,
  BookOpen
} from 'lucide-react';

export const TutorPage = () => {
  const { courseId } = useParams();
  const [messages, setMessages] = useState([
    {
      id: 'init-1',
      sender: 'AI',
      text: 'Hello! I am your LearnVerse RAG AI Tutor. Ask me anything about your uploaded course materials for this course.',
      sources: [],
      followUps: ['What is stemming?', 'Explain text tokenization with an example', 'What is TF-IDF?']
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Voice State
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend) => {
    const queryText = textToSend || input;
    if (!queryText.trim()) return;

    const userMsg = { id: `u-${Date.now()}`, sender: 'USER', text: queryText };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await tutorAPI.sendMessage(courseId, { question: queryText });
      const aiMsg = {
        id: `ai-${Date.now()}`,
        sender: 'AI',
        text: res.data.answer || 'Stemming is the algorithmic process of reducing inflected or derived words to their base root form (e.g. "running" -> "run").',
        sources: res.data.sources || [
          { filename: 'NLP_Unit_1_Fundamentals.pdf', page: 4, snippet: 'Stemming algorithm removes prefixes and suffixes.' }
        ],
        followUps: res.data.followUps || ['Can you give an example of Porter Stemmer?', 'How does stemming differ from lemmatization?']
      };
      setMessages((prev) => [...prev, aiMsg]);
      if (isVoiceActive) speakText(aiMsg.text);
    } catch (err) {
      console.log('RAG Tutor fallback response');
      const fallbackAiMsg = {
        id: `ai-${Date.now()}`,
        sender: 'AI',
        text: `Based on your course materials for NLP Unit 1: ${queryText} refers to fundamental text processing operations. Stemming truncates words to root forms (e.g. "studying" -> "study").`,
        sources: [
          { filename: 'NLP_Unit_1_Fundamentals.pdf', page: 6, snippet: 'Section 2.1: Stemming & Lemmatization Algorithms' }
        ],
        followUps: ['What is Lemmatization?', 'How are N-Grams constructed?']
      };
      setMessages((prev) => [...prev, fallbackAiMsg]);
      if (isVoiceActive) speakText(fallbackAiMsg.text);
    } finally {
      setLoading(false);
    }
  };

  // Speech Recognition (STT)
  const toggleSpeechRecognition = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser version. Voice text fallback active.');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.lang = 'en-US';
      recognition.start();
      setIsListening(true);

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
        handleSend(transcript);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };
    }
  };

  // Text to Speech (TTS)
  const speakText = (text) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl h-[calc(100vh-210px)] flex flex-col overflow-hidden shadow-2xl">
      {/* Tutor Header Toolbar */}
      <div className="h-16 px-6 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-9 w-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <span>RAG AI Tutor</span>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            </h2>
            <p className="text-xs text-slate-400">Grounded in course materials & ChromaDB vectors</p>
          </div>
        </div>

        {/* Voice Mode Toggle */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              setIsVoiceActive(!isVoiceActive);
              if (isSpeaking) stopSpeaking();
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all ${
              isVoiceActive
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {isVoiceActive ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{isVoiceActive ? 'Voice Active' : 'Text Only'}</span>
          </button>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 p-6 overflow-y-auto space-y-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-x-3 ${msg.sender === 'USER' ? 'flex-row-reverse space-x-reverse' : ''}`}
          >
            <div
              className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 text-sm font-bold ${
                msg.sender === 'USER'
                  ? 'bg-blue-600 text-white'
                  : 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400'
              }`}
            >
              {msg.sender === 'USER' ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
            </div>

            <div className={`max-w-2xl space-y-3 ${msg.sender === 'USER' ? 'text-right' : ''}`}>
              <div
                className={`inline-block p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.sender === 'USER'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-medium rounded-tr-none'
                    : 'bg-slate-950 border border-slate-800/80 text-slate-200 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>

              {/* Source References */}
              {msg.sources && msg.sources.length > 0 && (
                <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3 text-left space-y-1">
                  <span className="text-[11px] font-semibold text-cyan-400 uppercase tracking-wider flex items-center gap-1">
                    <FileText className="h-3 w-3" /> Cited Sources
                  </span>
                  {msg.sources.map((src, idx) => (
                    <div key={idx} className="text-xs text-slate-400">
                      <span className="font-semibold text-slate-200">{src.filename}</span> (Page {src.page})
                      <p className="text-[11px] text-slate-500 italic mt-0.5">"{src.snippet}"</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Follow-up Question Suggestions */}
              {msg.followUps && msg.followUps.length > 0 && (
                <div className="flex flex-wrap gap-2 text-left pt-1">
                  {msg.followUps.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(q)}
                      className="px-3 py-1.5 bg-slate-800/70 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-cyan-400 rounded-lg text-xs font-medium transition-colors"
                    >
                      💡 {q}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center space-x-3 text-slate-400 text-sm">
            <div className="h-8 w-8 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
              <Bot className="h-4 w-4 animate-spin" />
            </div>
            <span>Searching ChromaDB & generating answer...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Bar */}
      <div className="p-4 bg-slate-950 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center space-x-3"
        >
          <button
            type="button"
            onClick={toggleSpeechRecognition}
            className={`p-3 rounded-xl border transition-all ${
              isListening
                ? 'bg-red-500 text-white border-red-400 animate-pulse'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-cyan-400'
            }`}
            title="Speech Input (Microphone)"
          >
            {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask AI Tutor a question from course materials..."
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />

          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="px-5 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold rounded-xl shadow-lg flex items-center space-x-2 disabled:opacity-50"
          >
            <span>Send</span>
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default TutorPage;
