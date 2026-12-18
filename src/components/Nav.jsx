import React from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Nav = ({ toggleTerminal }) => {
  const { t, lang, toggleLanguage } = useLanguage();

  const links = [
    { href: '#jornada', label: t.timeline.title_highlight },
    { href: '#projetos', label: t.header.projects },
    { href: '#estudos', label: t.education.badge },
    { href: '#contato', label: t.header.contact },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-ink/55 backdrop-blur-md border-b border-line">
      <nav aria-label="Principal" className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="font-display text-lg text-paper">Matheus <span className="text-gradient">Marafon</span></a>

        <ul className="hidden md:flex items-center gap-8 text-sm text-muted">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-paper transition-colors">{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            aria-label={lang === 'pt' ? 'Switch to English' : 'Mudar para português'}
            className="px-3 py-1.5 text-xs font-mono text-muted hover:text-paper border border-line rounded-md transition-colors"
          >
            {lang === 'pt' ? 'EN' : 'PT'}
          </button>
          <button
            onClick={toggleTerminal}
            aria-label="Terminal"
            className="p-2 text-muted hover:text-accent border border-line rounded-md transition-colors"
          >
            <TerminalIcon size={16} />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Nav;
