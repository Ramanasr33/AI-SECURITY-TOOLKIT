
import React, { useState, useRef, useEffect } from 'react';
import { queryThreatIntel } from '../services/geminiService';
import { ChatMessage } from '../types';

const Intelligence: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSend = async () => {
    if (!input.trim() || isThinking) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    try {
      const response = await queryThreatIntel(input, messages.map(m => ({ role: m.role, text: m.text })));
      const aiMsg: ChatMessage = { role: 'assistant', text: response };
      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', text: "Error: Neural link failed. Connection unstable." }]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="p-8 h-full flex flex-col space-y-6">
      <header>
        <h2 className="text-3xl font-bold">Neural Threat Intel</h2>
        <p className="text-slate-400 mt-1">Ask CyberSentinel about CVEs, TTPs, or complex defense logic.</p>
      </header>

      <div className="flex-1 bg-slate-900/50 border border-slate-800 rounded-2xl glass overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide" ref={scrollRef}>
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center space-y-6 text-center opacity-40">
              <i className="fa-solid fa-brain-circuit text-6xl text-emerald-500"></i>
              <div className="max-w-md">
                <p className="text-lg font-bold">Secure Intel Terminal Active</p>
                <p className="text-sm">Try: "Summarize recent TTPs for North Korean APT groups" or "How to detect Log4j exploitation in real-time?"</p>
              </div>
            </div>
          )}
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl p-4 ${
                msg.role === 'user' 
                  ? 'bg-emerald-600 text-white ml-12 rounded-tr-none' 
                  : 'bg-slate-800 text-slate-200 mr-12 rounded-tl-none border border-slate-700'
              }`}>
                <div className="flex items-center space-x-2 mb-2">
                  <i className={`fa-solid ${msg.role === 'user' ? 'fa-user-secret' : 'fa-robot'} text-xs opacity-50`}></i>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">
                    {msg.role === 'user' ? 'Operator' : 'CyberSentinel'}
                  </span>
                </div>
                <div className="prose prose-invert max-w-none text-sm leading-relaxed whitespace-pre-wrap">
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
          {isThinking && (
            <div className="flex justify-start">
              <div className="bg-slate-800 text-slate-200 mr-12 rounded-2xl rounded-tl-none border border-slate-700 p-4">
                <div className="flex items-center space-x-3">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                  <span className="text-xs font-mono text-emerald-500">PROCESSING DEEP ANALYTICS...</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-slate-950/50 border-t border-slate-800">
          <div className="flex items-center space-x-3 bg-slate-900 border border-slate-800 rounded-xl p-2 focus-within:border-emerald-500/50 transition-all">
            <input
              type="text"
              className="flex-1 bg-transparent border-none focus:ring-0 text-slate-200 px-4 py-2 placeholder:text-slate-600"
              placeholder="Query global threat intelligence database..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button
              onClick={handleSend}
              disabled={isThinking || !input}
              className="w-10 h-10 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Intelligence;
