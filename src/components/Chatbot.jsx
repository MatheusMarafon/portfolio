import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Bot, Sparkles, Send, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const Chatbot = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{ type: 'bot', text: t.chatbot.welcome }]);
    }
  }, [isOpen, t]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleOptionClick = (optionIndex) => {
    const options = [
      t.chatbot.options[0], t.chatbot.options[1], t.chatbot.options[2], t.chatbot.options[3]
    ];
    
    setMessages(prev => [...prev, { type: 'user', text: options[optionIndex] }]);

    setTimeout(() => {
      let reply = "";
      switch(optionIndex) {
        case 0: reply = t.chatbot.answers.python; break;
        case 1: reply = t.chatbot.answers.auto; break;
        case 2: reply = t.chatbot.answers.contact; break;
        case 3: reply = t.chatbot.answers.tcc; break;
        default: reply = "Posso ajudar em algo mais?";
      }
      setMessages(prev => [...prev, { type: 'bot', text: reply }]);
    }, 600);
  };

  return (
    <>
      {/* BOTÃO FLUTUANTE CLEAN */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        aria-label="Chat"
        className={`fixed bottom-8 right-6 z-50 p-4 rounded-full bg-accent text-ink shadow-lg shadow-black/40 hover:bg-sky transition-colors ${isOpen ? 'hidden' : 'block'}`}
      >
        <MessageSquare size={24} />
      </motion.button>

      {/* JANELA DO CHAT */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-8 right-6 z-50 w-80 md:w-96 rounded-xl overflow-hidden flex flex-col h-[500px] shadow-2xl shadow-black/50 border border-white/10 backdrop-blur-xl bg-ink/95"
          >
            {/* --- HEADER PADRÃO (Ícone + Texto) --- */}
            <div className="p-4 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                {/* Avatar do Bot (Ícone) */}
                <div className="p-2.5 rounded-lg bg-accent/15">
                    <Bot size={20} className="text-accent" />
                </div>
                <div>
                    <span className="font-bold block text-sm text-paper tracking-wide">{t.chatbot.header}</span>
                    <span className="text-[10px] text-accent flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent"></span> 
                        Online Assistant
                    </span>
                </div>
              </div>
              
              <button 
                onClick={() => setIsOpen(false)} aria-label="Close" 
                className="text-muted hover:text-paper transition bg-white/5 rounded-full p-1.5 hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </div>

            {/* --- ÁREA DE MENSAGENS --- */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}>
                  
                  {/* Ícone pequeno do Bot ao lado da mensagem */}
                  {msg.type === 'bot' && (
                    <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center shrink-0 mb-1">
                        <Bot size={12} className="text-sky" />
                    </div>
                  )}

                  <div className={`max-w-[80%] p-3 text-xs md:text-sm leading-relaxed shadow-sm ${
                    msg.type === 'user' 
                      ? 'bg-accent text-ink rounded-2xl rounded-br-none' 
                      : 'bg-white/5 text-paper rounded-2xl rounded-bl-none border border-white/10'
                  }`}>
                    {msg.text}
                  </div>

                  {/* Ícone pequeno do User */}
                  {msg.type === 'user' && (
                    <div className="w-6 h-6 rounded-full bg-accent/15 flex items-center justify-center shrink-0 mb-1">
                        <User size={12} className="text-sky" />
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* --- OPÇÕES (FOOTER) --- */}
            <div className="p-3 border-t border-white/10">
               <div className="flex items-center gap-2 mb-2 text-xs text-sky font-mono pl-1">
                 <Sparkles size={12} />
                 {t.chatbot.input_placeholder}
               </div>
               <div className="grid grid-cols-1 gap-2">
                 {t.chatbot.options.map((opt, idx) => (
                   <button 
                     key={idx}
                     onClick={() => handleOptionClick(idx)}
                     className="text-left text-xs px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-muted hover:text-paper transition border border-white/10 hover:border-sky/50 active:scale-[0.98] flex items-center justify-between group"
                   >
                     {opt}
                     <span className="opacity-0 group-hover:opacity-100 transition-opacity text-sky">→</span>
                   </button>
                 ))}
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;