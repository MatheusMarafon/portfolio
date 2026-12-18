import React, { useState, useEffect, lazy, Suspense } from 'react';
import Nav from './components/Nav';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

// Chat e terminal são extras: carregam sob demanda, fora do caminho crítico
const Chatbot = lazy(() => import('./components/Chatbot'));
const Terminal = lazy(() => import('./components/Terminal'));

const App = () => {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [extrasReady, setExtrasReady] = useState(false);

  // O chat só carrega depois que a página ficou ociosa
  useEffect(() => {
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 2000));
    const cancel = window.cancelIdleCallback || clearTimeout;
    const id = idle(() => setExtrasReady(true), { timeout: 4000 });
    return () => cancel(id);
  }, []);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-bg"
      >
        Pular para o conteúdo
      </a>
      <Nav onToggleTerminal={() => setTerminalOpen((o) => !o)} />
      <main id="conteudo">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <Suspense fallback={null}>
        {extrasReady && <Chatbot />}
        {terminalOpen && <Terminal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />}
      </Suspense>
    </>
  );
};

export default App;
