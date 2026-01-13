
import React, { useState, useRef, useEffect } from 'react';
import { Message } from '../types';
import { chatWithGemini, generateSpeech } from '../services/geminiService';
import { Send, Volume2, Bot, User } from 'lucide-react';

interface ChatBotProps {
  isOnline: boolean;
}

const ChatBot: React.FC<ChatBotProps> = ({ isOnline }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! I am your FitGemini Coach. How can I help you reach your goals today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping || !isOnline) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const response = await chatWithGemini(userMsg, messages);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I had trouble connecting. Please try again." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleVoice = async (text: string) => {
    if (!isOnline) return;
    try {
      await generateSpeech(text);
    } catch (err) {
      console.error("TTS failed", err);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-130px)]">
      <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl relative shadow-sm ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
            }`}>
              <div className="flex items-start gap-2 mb-1">
                {msg.role === 'model' ? <Bot size={14} className="mt-1" /> : <User size={14} className="mt-1" />}
                <p className="text-sm leading-relaxed">{msg.text}</p>
              </div>
              {msg.role === 'model' && (
                <button 
                  onClick={() => handleVoice(msg.text)}
                  disabled={!isOnline}
                  className={`absolute bottom-1 right-2 transition-colors ${!isOnline ? 'text-slate-300' : 'text-indigo-400 hover:text-indigo-600'}`}
                >
                  <Volume2 size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none animate-pulse text-slate-400 text-xs">
              FitGemini is thinking...
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-100">
        {!isOnline && (
          <p className="text-[10px] text-amber-600 font-bold text-center mb-2">Connect to the internet to chat with your coach</p>
        )}
        <div className={`flex items-center gap-2 p-1 rounded-full border transition-shadow ${
          !isOnline ? 'bg-slate-100 border-slate-200 cursor-not-allowed' : 'bg-slate-50 border-slate-200 focus-within:ring-2 focus-within:ring-indigo-500'
        }`}>
          <input
            type="text"
            value={input}
            disabled={!isOnline}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={isOnline ? "Ask anything about fitness..." : "Chat disabled while offline"}
            className="flex-1 bg-transparent px-4 py-2 outline-none text-sm disabled:text-slate-400"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping || !isOnline}
            className="bg-indigo-600 text-white p-2 rounded-full shadow-lg disabled:opacity-50 disabled:bg-slate-300 disabled:shadow-none"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;
