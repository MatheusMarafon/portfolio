import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '../data/profile';
import { skillGroups } from '../data/skills';

const tone = {
  user: 'text-fg',
  system: 'text-muted',
  response: 'text-fg/90',
  success: 'text-accent',
  warning: 'text-yellow-300',
  error: 'text-red-400',
};

const INTRO = [
  { type: 'system', content: 'Shell interativo do portfólio.' },
  { type: 'success', content: 'Comandos disponíveis:' },
  { type: 'response', content: '  about          quem sou' },
  { type: 'response', content: '  skills         tecnologias' },
  { type: 'response', content: '  projects       destaques' },
  { type: 'response', content: '  cv             baixar currículo' },
  { type: 'response', content: '  contact        e-mail, GitHub e LinkedIn' },
  { type: 'response', content: '  clear          limpar a tela' },
];

const Terminal = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState(INTRO);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 100);
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' });
  }, [history]);

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase();
    const next = [...history, { type: 'user', content: `$ ${raw}` }];
    const out = (type, content) => next.push({ type, content });

    switch (cmd) {
      case '':
        break;
      case 'help':
        INTRO.slice(1).forEach((l) => next.push(l));
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      case 'about':
        out('response', `${profile.name}: ${profile.role}.`);
        out('response', profile.status);
        out('response', profile.location);
        break;
      case 'skills':
        skillGroups.forEach((g) => out('response', `${g.title.padEnd(22)} ${g.items.join(', ')}`));
        break;
      case 'projects':
        out('response', 'VeTech · PetConnect · Mapa Mental IA');
        out('system', 'Detalhes na seção Projetos da página.');
        break;
      case 'cv': {
        out('success', 'Baixando currículo...');
        const a = document.createElement('a');
        a.href = `${import.meta.env.BASE_URL}${profile.cvPath}`;
        a.download = 'Curriculo_Matheus_Marafon.pdf';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        break;
      }
      case 'contact':
        out('response', `E-mail:  ${profile.email}`);
        out('response', `GitHub:  ${profile.github}`);
        out('response', `LinkedIn: ${profile.linkedin}`);
        break;
      default:
        out('error', `comando não encontrado: ${cmd}`);
        out('system', "Digite 'help' para ver os comandos.");
    }
    setHistory(next);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-label="Terminal"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          className="fixed inset-x-3 bottom-3 z-50 flex h-[22rem] flex-col overflow-hidden rounded-xl border border-white/15 bg-surface font-mono text-sm shadow-2xl shadow-black/60 md:inset-x-auto md:bottom-6 md:left-6 md:w-[34rem]"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
            <span className="text-xs text-muted">terminal</span>
            <button onClick={onClose} aria-label="Fechar terminal" className="rounded px-2 text-muted hover:text-fg">✕</button>
          </div>

          <div className="flex-1 overflow-y-auto p-4" onClick={() => inputRef.current?.focus()}>
            {history.map((line, i) => (
              <p key={i} className={`mb-1 whitespace-pre-wrap break-words ${tone[line.type]}`}>{line.content}</p>
            ))}
            <div className="mt-2 flex items-center gap-2">
              <span className="text-accent" aria-hidden="true">$</span>
              <input
                ref={inputRef}
                aria-label="Comando"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && run(input)}
                className="flex-1 border-none bg-transparent text-fg caret-accent outline-none"
                autoComplete="off"
                spellCheck="false"
                placeholder="digite help"
              />
            </div>
            <div ref={bottomRef} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

Terminal.propTypes = { isOpen: PropTypes.bool.isRequired, onClose: PropTypes.func.isRequired };
export default Terminal;
