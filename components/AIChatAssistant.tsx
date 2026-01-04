
import React, { useState, useRef, useEffect } from 'react';
import { getLogisticsAdvice, optimizeRoute } from '../services/geminiService';
import { ChatMessage, Shipment } from '../types';

interface AIChatAssistantProps {
  shipments: Shipment[];
}

const AIChatAssistant: React.FC<AIChatAssistantProps> = ({ shipments }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "Hello! I'm your Odimelinks AI Assistant. I can now optimize routes using real-time global data. How can I help you today?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('Analyzing network...');
  const scrollRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    { label: "Optimize Routes", prompt: "Look at my active shipments and suggest route optimizations based on current global traffic and port conditions." },
    { label: "Check Delays", prompt: "Are there any current global events or weather patterns that might delay my shipments?" },
    { label: "Risk Analysis", prompt: "Provide a quick risk summary of our highest priority shipments." },
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isLoading]);

  const handleSend = async (customPrompt?: string) => {
    const userMessage = customPrompt || input;
    if (!userMessage.trim() || isLoading) return;

    if (!customPrompt) setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);
    setLoadingText('Consulting global traffic data...');

    try {
      const response = await getLogisticsAdvice(userMessage, shipments);
      setMessages(prev => [...prev, { role: 'model', content: response || 'I was unable to generate a response. Please try again.' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', content: "I'm having trouble accessing real-time data at the moment. Please check your network connection." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (prompt: string) => {
    handleSend(prompt);
  };

  return (
    <>
      {/* Trigger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-indigo-600 text-white rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50 ring-4 ring-indigo-600/20 active:scale-95"
        aria-label="Open AI Assistant"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[420px] h-[75vh] sm:h-[650px] bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 flex flex-col z-50 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="p-5 sm:p-6 bg-slate-900 text-white flex justify-between items-center">
            <div>
              <h3 className="font-bold flex items-center gap-2 text-base">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Odimelinks AI Agent
              </h3>
              <p className="text-[10px] text-slate-400 mt-0.5 uppercase tracking-widest font-black">Search Grounding Active</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white p-1">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] sm:max-w-[80%] px-4 py-3.5 rounded-2xl text-[13px] leading-relaxed whitespace-pre-wrap shadow-sm ${
                  m.role === 'user' 
                    ? 'bg-indigo-600 text-white shadow-indigo-600/10 rounded-tr-none' 
                    : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200 px-4 py-3.5 rounded-2xl shadow-sm flex flex-col gap-2">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-75" />
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-150" />
                  </div>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{loadingText}</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 sm:p-5 border-t border-slate-100 bg-white">
            {/* Suggestions chips */}
            {!isLoading && (
              <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar -mx-1 px-1">
                {suggestions.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestionClick(s.prompt)}
                    className="whitespace-nowrap px-4 py-2 bg-slate-100 border border-slate-200 rounded-full text-[11px] font-bold text-slate-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition-all active:scale-95"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}
            
            <div className="flex gap-2 items-center">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Message AI Agent..."
                className="flex-1 bg-slate-100 border-none rounded-2xl px-5 py-3.5 text-sm focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
              />
              <button 
                onClick={() => handleSend()}
                disabled={isLoading}
                className="bg-indigo-600 text-white p-3.5 rounded-2xl hover:bg-indigo-700 transition-all disabled:opacity-50 shadow-xl shadow-indigo-600/30 active:scale-90"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 12h14M12 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
};

export default AIChatAssistant;
