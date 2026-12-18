import React from 'react';
import Container from '../ui/Container';
import EmailLink from '../ui/EmailLink';
import { profile, socials } from '../../data/profile';

const Footer = () => (
  <footer className="border-t border-white/10 py-10 text-sm text-muted">
    <Container className="flex flex-wrap items-center justify-between gap-4">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <nav aria-label="Links do rodapé" className="flex items-center gap-6">
        {socials.map((s) => {
          if (s.id === 'email') return <EmailLink key={s.id} className="hover:text-fg">{s.label}</EmailLink>;
          const external = /^https?:/.test(s.href);
          return (
            <a
              key={s.id}
              href={s.href}
              aria-label={s.aria}
              title={s.title}
              className="hover:text-fg"
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {s.label}
            </a>
          );
        })}
        <a href="#top" className="hover:text-fg">Voltar ao topo</a>
      </nav>
    </Container>
  </footer>
);

export default Footer;
