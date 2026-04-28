import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, User, Bot, Send, Sparkles } from 'lucide-react';
import { CHAT_FLOWS } from '../data/ElectionData';

const ChatAssistant = () => {
  const [messages, setMessages] = useState([
    { role: 'bot', text: CHAT_FLOWS.initial.message, options: CHAT_FLOWS.initial.options }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleOptionClick = (option) => {
    const userMsg = { role: 'user', text: option.label };
    setMessages(prev => [...prev, userMsg]);

    setIsTyping(true);
    
    setTimeout(() => {
      const nextFlow = CHAT_FLOWS[option.next];
      const botMsg = { 
        role: 'bot', 
        text: nextFlow 
          ? nextFlow.message 
          : "I'm still learning about that specific topic. Why don't we go back to the main menu and explore something else?",
        options: nextFlow?.options || CHAT_FLOWS.initial.options
      };
      
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="fade-in">
      <div className="mb-12">
        <h2 className="text-4xl font-bold mb-4">Election Assistant</h2>
        <p className="text-text-muted text-lg">Have questions? Chat with our virtual assistant to learn the basics.</p>
      </div>

      <div className="glass-card flex flex-col h-[650px] p-0 overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-glass-border bg-white/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center border border-primary/20 text-primary">
              <Bot size={36} />
            </div>
            <div>
              <h4 className="font-bold text-lg">ECI Support Bot</h4>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                <span className="text-xs text-secondary font-medium uppercase tracking-widest">Active Now</span>
              </div>
            </div>
          </div>
          <Sparkles className="text-primary/40" size={20} />
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-black/10">
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'bot' ? 'justify-start' : 'justify-end'} gap-4`}
            >
              {msg.role === 'bot' && (
                <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot size={18} className="text-primary" />
                </div>
              )}
              
              <div className={`max-w-[75%] space-y-4`}>
                <div className={`p-5 rounded-2xl ${
                  msg.role === 'bot' 
                    ? 'bg-white/5 border border-glass-border rounded-tl-none' 
                    : 'bg-primary text-white rounded-tr-none shadow-lg shadow-primary/20'
                }`}>
                  <p className="text-[15px] leading-relaxed">{msg.text}</p>
                </div>

                {msg.role === 'bot' && msg.options && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {msg.options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleOptionClick(opt)}
                        className="text-xs py-2.5 px-5 rounded-xl bg-white/5 border border-glass-border hover:border-primary/50 hover:bg-primary/10 hover:text-primary transition-all font-semibold"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {msg.role === 'user' && (
                <div className="w-9 h-9 rounded-full bg-white/10 border border-glass-border flex items-center justify-center flex-shrink-0 mt-1">
                  <User size={18} />
                </div>
              )}
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex justify-start gap-4">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                <Bot size={18} className="text-primary" />
              </div>
              <div className="bg-white/5 p-5 rounded-2xl rounded-tl-none border border-glass-border">
                <div className="flex gap-1.5">
                  <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Footer Area */}
        <div className="p-6 border-t border-glass-border bg-white/5">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <input 
                type="text" 
                placeholder="Ask something about elections..." 
                className="w-full bg-black/20 border border-glass-border rounded-xl px-5 py-4 outline-none focus:border-primary/50 transition-all text-sm pr-12 cursor-not-allowed opacity-60"
                disabled
              />
              <MessageCircle className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
            </div>
            <button className="p-4 rounded-xl bg-primary/10 text-primary border border-primary/20 opacity-50 cursor-not-allowed">
              <Send size={22} />
            </button>
          </div>
          <div className="text-center mt-4">
            <span className="text-[10px] text-text-muted uppercase tracking-[0.2em] font-bold">Powered by Election Wisdom</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatAssistant;
