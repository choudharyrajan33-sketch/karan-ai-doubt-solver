'use client';

import { useState, useRef, useEffect } from 'react';

export default function Home() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const recognitionRef = useRef(null);

  // 🔥 NO QUOTA — Unlimited uses
  // useEffect for theme only, no quota saving

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Chrome browser use karo voice ke liye');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'hi-IN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setQuestion(text);
    };

    recognition.start();
    recognitionRef.current = recognition;
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const solveDoubt = async () => {
    if (!question.trim()) {
      alert('Pehle kuch likho ya bolo');
      return;
    }

    // 🔥 NO QUOTA CHECK — Unlimited access
    setLoading(true);
    setAnswer('');

    try {
      const res = await fetch('/api/solve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      });
      const data = await res.json();
      setAnswer(data.answer || data.error);
    } catch (err) {
      setAnswer('Network issue. Thodi der baad try karo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-300 ${isDarkMode ? 'bg-black' : 'bg-gray-50'}`}>
      {/* Animated Gradient Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[150px] opacity-30 animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600 rounded-full blur-[150px] opacity-20 animate-float-delay"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-600 rounded-full blur-[150px] opacity-10 animate-pulse-slow"></div>
      </div>

      {/* Navbar with Neon Border */}
      <nav className="relative z-10 border-b border-transparent bg-black/40 backdrop-blur-xl sticky top-0"
           style={{ borderImage: 'linear-gradient(90deg, #a855f7, #ec4899, #3b82f6) 1', borderBottomWidth: '1px', borderBottomStyle: 'solid' }}>
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/50 ring-2 ring-purple-400/30">
                <span className="text-white text-xl">🧠</span>
              </div>
              <div>
                <span className="font-bold text-xl bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  Infinity One
                </span>
                <span className="ml-2 text-xs px-2 py-0.5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 rounded-full border border-purple-500/30">
                  Karan AI
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* 🔥 UNLIMITED BADGE — No quota display */}
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full border border-green-500/30"
                   style={{ boxShadow: '0 0 10px rgba(34,197,94,0.3)' }}>
                <span className="text-green-400">⚡</span>
                <span className="text-sm text-gray-300">Unlimited</span>
                <span className="text-xs text-green-400 font-bold">FREE</span>
              </div>
              
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition"
                style={{ boxShadow: '0 0 5px rgba(168,85,247,0.2)' }}
              >
                {isDarkMode ? '☀️' : '🌙'}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-4xl mx-auto px-6 py-16">
        {/* Hero Badge with Neon */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full border border-purple-500/30 backdrop-blur-sm"
               style={{ boxShadow: '0 0 15px rgba(168,85,247,0.3)' }}>
            <span className="text-yellow-400 text-sm">✨</span>
            <span className="text-xs text-purple-300 font-medium">Hinglish-First AI Tutor | Unlimited Free</span>
          </div>
        </div>

        {/* Hero Title */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent"
              style={{ textShadow: '0 0 30px rgba(168,85,247,0.3)' }}>
            Hinglish AI
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Bolo ya Likho — <span className="text-purple-400 font-semibold">Hinglish</span> में जवाब, 
            <span className="text-blue-400 font-semibold"> Code Explanation</span> के साथ
          </p>
          <p className="text-green-400 text-sm mt-2 flex items-center justify-center gap-1">
            <span>⚡</span> Unlimited Free Access — No Limits! <span>⚡</span>
          </p>
        </div>

        {/* Main Card with Neon Border & Glow */}
        <div className="bg-black/40 backdrop-blur-xl rounded-2xl p-8 transition-all duration-300"
             style={{
               border: '1px solid transparent',
               borderImage: 'linear-gradient(135deg, #a855f7, #ec4899, #3b82f6) 1',
               boxShadow: '0 0 25px rgba(168,85,247,0.2), 0 0 50px rgba(236,72,153,0.1), inset 0 0 20px rgba(168,85,247,0.05)'
             }}>
          
          {/* Voice Section with Neon Ring */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative">
              <div className={`absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 blur-xl transition-opacity duration-300 ${isListening ? 'opacity-100 animate-pulse-ring' : 'opacity-0'}`}></div>
              <button
                onMouseDown={startListening}
                onMouseUp={stopListening}
                onTouchStart={startListening}
                onTouchEnd={stopListening}
                className={`relative w-28 h-28 rounded-full transition-all duration-300 ${
                  isListening 
                    ? 'bg-gradient-to-r from-red-500 to-pink-500 scale-110' 
                    : 'bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105'
                }`}
                style={{
                  boxShadow: isListening ? '0 0 30px rgba(236,72,153,0.8), 0 0 60px rgba(168,85,247,0.4)' : '0 0 20px rgba(168,85,247,0.5)'
                }}
              >
                <div className="absolute inset-0 rounded-full bg-white/20 animate-ping opacity-0 group-hover:opacity-100"></div>
                <span className="text-4xl relative z-10">🎤</span>
                <p className="text-xs mt-1 relative z-10 text-white/80">
                  {isListening ? 'Listening...' : 'Hold to Speak'}
                </p>
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-3">Press & hold, speak your doubt, release</p>
          </div>

          {/* Question Input with Neon Border */}
          <div className="mb-6">
            <label className="block text-gray-300 mb-2 text-sm font-medium flex items-center gap-2">
              <span>📝 Your Question</span>
              <span className="text-xs px-2 py-0.5 bg-green-500/20 text-green-300 rounded-full border border-green-500/30"
                     style={{ boxShadow: '0 0 5px rgba(34,197,94,0.3)' }}>Unlimited Questions</span>
            </label>
            <textarea
              className="w-full p-4 bg-black/60 rounded-xl text-white placeholder-gray-500 outline-none resize-none transition-all"
              style={{
                border: '1px solid rgba(168,85,247,0.3)',
                boxShadow: '0 0 10px rgba(168,85,247,0.1), inset 0 0 10px rgba(0,0,0,0.3)'
              }}
              rows="3"
              placeholder="Example: 'bhai recursion kya hota hai example deke samjha'"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onFocus={(e) => e.target.style.boxShadow = '0 0 20px rgba(168,85,247,0.3)'}
              onBlur={(e) => e.target.style.boxShadow = '0 0 10px rgba(168,85,247,0.1)'}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => setQuestion('')}
              className="flex-1 bg-white/5 py-3 rounded-xl font-medium text-gray-300 transition-all hover:scale-[1.02]"
              style={{
                border: '1px solid rgba(168,85,247,0.3)',
                boxShadow: '0 0 10px rgba(168,85,247,0.1)'
              }}
            >
              🗑️ Clear
            </button>
            <button
              onClick={solveDoubt}
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-3 rounded-xl font-semibold text-white transition-all disabled:opacity-50 flex items-center justify-center gap-2 hover:scale-[1.02]"
              style={{
                boxShadow: '0 0 20px rgba(168,85,247,0.5), 0 0 40px rgba(236,72,153,0.2)'
              }}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Thinking...
                </>
              ) : (
                <>✨ Solve Doubt</>
              )}
            </button>
          </div>
        </div>

        {/* Answer Section with Neon Border */}
        {answer && (
          <div className="mt-8 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-2xl p-6 animate-fadeIn backdrop-blur-sm transition-all"
               style={{
                 border: '1px solid transparent',
                 borderImage: 'linear-gradient(135deg, #22c55e, #10b981, #14b8a6) 1',
                 boxShadow: '0 0 30px rgba(34,197,94,0.15), inset 0 0 20px rgba(34,197,94,0.05)'
               }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center"
                   style={{ boxShadow: '0 0 10px rgba(34,197,94,0.5)' }}>
                <span>💡</span>
              </div>
              <h2 className="text-lg font-semibold text-white">Answer</h2>
              <div className="ml-auto flex gap-2">
                <button 
                  onClick={() => navigator.clipboard.writeText(answer)}
                  className="text-xs px-2 py-1 bg-white/10 rounded hover:bg-white/20 transition"
                  style={{ border: '1px solid rgba(34,197,94,0.3)', boxShadow: '0 0 5px rgba(34,197,94,0.2)' }}
                >
                  📋 Copy
                </button>
              </div>
            </div>
            <div className="prose prose-invert max-w-none">
              <div className="text-gray-300 leading-relaxed whitespace-pre-wrap text-base">
                {answer}
              </div>
            </div>
          </div>
        )}

        {/* Empty State / Examples */}
        {!answer && !loading && (
          <div className="mt-12 text-center">
            <div className="text-5xl mb-4 opacity-30">🤔💬</div>
            <p className="text-gray-500 text-sm">Try asking something like (Unlimited times):</p>
            <div className="flex flex-wrap justify-center gap-2 mt-3">
              {['"loop kya hota hai"', '"recursion samjhao"', '"array sort kaise kare"', '"function vs method"'].map((ex, i) => (
                <button
                  key={i}
                  onClick={() => setQuestion(ex.replace(/"/g, ''))}
                  className="text-xs px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 transition"
                  style={{
                    border: '1px solid rgba(168,85,247,0.3)',
                    boxShadow: '0 0 5px rgba(168,85,247,0.1)'
                  }}
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer with Neon Border */}
      <footer className="relative z-10 mt-20 py-6"
              style={{
                borderTop: '1px solid transparent',
                borderImage: 'linear-gradient(90deg, #a855f7, #ec4899, #3b82f6) 1'
              }}>
        <div className="max-w-4xl mx-auto px-6 text-center text-gray-500 text-xs">
          <p>🚀 Built for Indian students • <span className="text-green-400">Unlimited Free Access</span> • Hinglish-first AI Tutor</p>
          <p className="mt-1 text-purple-400/50">Team Infinity One | Karan AI — No limits, no charges, just learning!</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delay {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(20px); }
        }
        @keyframes pulse-ring {
          0% { opacity: 0.4; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.5); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delay {
          animation: float-delay 8s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-ring 4s ease-in-out infinite;
        }
        .animate-pulse-ring {
          animation: pulse-ring 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}