import React from 'react';
import Container from '../ui/Container';
import { profile } from '../../data/profile';

const Footer = () => (
  <footer className="border-t border-white/10 py-10 text-sm text-muted">
    <Container className="flex flex-wrap items-center justify-between gap-4">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <nav aria-label="Links do rodapé" className="flex items-center gap-6">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-fg">GitHub</a>
        {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">LinkedIn</a>}
        <a href={`mailto:${profile.email}`} className="hover:text-fg">E-mail</a>
        <a href="#top" className="hover:text-fg">Voltar ao topo</a>
      </nav>
    </Container>
  </footer>
);

export default Footer;
