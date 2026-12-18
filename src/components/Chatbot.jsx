import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Bot, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { chatbot } from '../data/chatbot';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ from: 'bot', text: chatbot.welcome }]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages, isOpen]);

  const ask = (option) => {
    setMessages((m) => [...m, { from: 'user', text: option.label }]);
    setTimeout(() => setMessages((m) => [...m, { from: 'bot', text: option.answer }]), 500);
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Abrir chat"
          className="fixed bottom-6 right-5 z-50 rounded-full bg-accent p-4 text-bg shadow-lg shadow-black/40 transition-colors hover:bg-sky"
        >
          <MessageSquare size={22} aria-hidden="true" />
        </button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label={chatbot.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-3 right-3 z-50 flex h-[30rem] max-h-[85vh] w-[calc(100vw-1.5rem)] max-w-sm flex-col overflow-hidden rounded-xl border border-white/15 bg-surface shadow-2xl shadow-black/60 sm:bottom-6 sm:right-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 p-4">
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-accent/15 p-2"><Bot size={18} className="text-accent" aria-hidden="true" /></span>
                <span className="text-sm font-semibold text-fg">{chatbot.title}</span>
              </div>
              <button onClick={() => setIsOpen(false)} aria-label="Fechar chat" className="rounded-full p-1.5 text-muted hover:text-fg">
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
              {messages.map((m, i) => (
                <div key={i} className={`flex items-end gap-2 ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {m.from === 'bot' && <Bot size={14} className="mb-2 shrink-0 text-sky" aria-hidden="true" />}
                  <p className={`max-w-[80%] rounded-2xl p-3 text-sm leading-relaxed ${
                    m.from === 'user' ? 'rounded-br-none bg-accent text-bg' : 'rounded-bl-none border border-white/10 bg-white/5 text-fg'
                  }`}>{m.text}</p>
                  {m.from === 'user' && <User size={14} className="mb-2 shrink-0 text-accent" aria-hidden="true" />}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <div className="border-t border-white/10 p-3">
              <p className="mb-2 pl-1 font-mono text-xs text-muted">{chatbot.hint}</p>
              <div className="grid gap-2">
                {chatbot.options.map((o) => (
                  <button
                    key={o.label}
                    onClick={() => ask(o)}
                    className="rounded-lg border border-white/10 px-4 py-2.5 text-left text-sm text-muted transition-colors hover:border-sky/50 hover:text-fg"
                  >
                    {o.label}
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
