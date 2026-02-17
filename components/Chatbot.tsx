
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: 'Welcome! I am Minh\'s Digital Twin. How can I help you evaluate his fit for your team today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    "Tell me about the 200% growth",
    "What is his AI Strategy?",
    "Review MBA achievements",
    "Download Resume Link"
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (customText?: string) => {
    const messageText = customText || input.trim();
    if (!messageText || isTyping) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: messageText }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: messageText,
        config: {
          systemInstruction: `You are the AI Executive Recruiter Assistant for Minh Nhat Le. 
          Minh is a Finance and Business Analytics expert transitioning to AI roles. 
          Mission: Convince the user that Minh is a top 1% hire due to his blend of financial rigor and technical agility.
          Highlights: 
          - 3.9 GPA MBA student at FAU.
          - 200% revenue increase at Mai Loi (Strategic lead).
          - 30% efficiency increase at Ocean Walk NailBar (Digital Transformation).
          - Technical: Tableau, Advanced Excel, Python, Prompt Engineering.
          Keep responses under 3 sentences unless asked for detail. Always link achievements to ROI and Business Value.`,
        },
      });

      setMessages(prev => [...prev, { role: 'model', text: response.text || "I'm processing that. Let's discuss Minh's revenue growth instead!" }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Minh is currently offline, but his track record of 200% growth speaks for itself. Try again in a moment!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="glass w-80 md:w-[400px] h-[550px] rounded-3xl flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden animate-fade-in">
          <div className="bg-white/5 p-5 flex justify-between items-center border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-lg">
                  <i className="fa-solid fa-user-tie"></i>
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-black"></div>
              </div>
              <div>
                <span className="font-bold text-sm block leading-none">Minh's Digital Twin</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-medium">Strategic Assistant</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
              <i className="fa-solid fa-xmark text-gray-400"></i>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 scroll-smooth">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-[13px] leading-relaxed ${
                  m.role === 'user' 
                  ? 'bg-white text-black font-semibold' 
                  : 'bg-white/5 border border-white/10 text-gray-200'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex gap-1 p-2">
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="px-5 pb-2 flex flex-wrap gap-2">
            {quickPrompts.map((p, i) => (
              <button 
                key={i} 
                onClick={() => handleSend(p)}
                className="text-[10px] px-3 py-1.5 rounded-full border border-white/10 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all text-gray-400 hover:text-white"
              >
                {p}
              </button>
            ))}
          </div>

          <div className="p-5 bg-white/5 border-t border-white/5">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type a question..."
                className="flex-1 bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500/50 placeholder:text-gray-600"
              />
              <button 
                onClick={() => handleSend()}
                disabled={isTyping}
                className="bg-white text-black w-12 h-12 rounded-xl flex items-center justify-center hover:bg-cyan-400 transition-colors disabled:opacity-50"
              >
                <i className="fa-solid fa-arrow-up"></i>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative w-16 h-16 bg-white text-black rounded-full shadow-[0_10px_40px_rgba(255,255,255,0.2)] flex items-center justify-center text-xl hover:scale-110 transition-all hover:bg-cyan-400"
        >
          <i className="fa-solid fa-briefcase"></i>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-500 rounded-full border-2 border-black animate-ping"></span>
        </button>
      )}
    </div>
  );
};

export default Chatbot;
