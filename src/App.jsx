import React, { useState, lazy, Suspense } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import { LanguageProvider } from './context/LanguageContext';

// Chat e terminal carregam sob demanda, sem bloquear o primeiro render
const Chatbot = lazy(() => import('./components/Chatbot'));
const Terminal = lazy(() => import('./components/Terminal'));

function App() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  return (
    <LanguageProvider>
      <a href="#projetos" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-accent focus:text-ink focus:px-3 focus:py-2 focus:rounded">
        Skip
      </a>
      <Nav toggleTerminal={() => setIsTerminalOpen((o) => !o)} />
      <main className="relative z-10">
        <Hero />
        <Timeline />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="relative z-10 max-w-6xl mx-auto px-6 py-12 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
        <span>© {new Date().getFullYear()} Matheus Marafon</span>
        <span className="flex items-center gap-6">
          <a href="https://github.com/MatheusMarafon" target="_blank" rel="noopener noreferrer" className="hover:text-paper transition-colors">GitHub</a>
          <a href="mailto:marafonmatheus1@gmail.com" className="hover:text-paper transition-colors">Email</a>
          <a href="#top" className="hover:text-paper transition-colors">↑</a>
        </span>
      </footer>
      <Suspense fallback={null}>
        <Chatbot />
      </Suspense>
      {isTerminalOpen && (
        <Suspense fallback={null}>
          <Terminal isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />
        </Suspense>
      )}
    </LanguageProvider>
  );
}

export default App;
