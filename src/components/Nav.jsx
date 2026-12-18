import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Menu, X, Terminal as TerminalIcon } from 'lucide-react';
import Container from './ui/Container';
import { profile, getSocial } from '../data/profile';

const links = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#skills', label: 'Tecnologias' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#contato', label: 'Contato' },
];

const Nav = ({ onToggleTerminal }) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-bg/80 backdrop-blur-md">
      <Container>
        <nav aria-label="Principal" className="flex h-16 items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 font-display text-lg text-fg">
            <img
              src={`${import.meta.env.BASE_URL}avatar-sm.png`}
              alt=""
              width="36"
              height="36"
              className="h-9 w-9 rounded-full ring-1 ring-accent/50"
            />
            <span>
              Matheus <span className="text-gradient">Marafon</span>
            </span>
          </a>

          <ul className="hidden items-center gap-8 text-sm text-muted md:flex">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} className="transition-colors hover:text-fg">{l.label}</a></li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={onToggleTerminal}
              aria-label="Abrir terminal"
              className="hidden rounded-md border border-white/15 p-2 text-muted transition-colors hover:text-accent sm:block"
            >
              <TerminalIcon size={16} aria-hidden="true" />
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="rounded-md border border-white/15 p-2 text-muted md:hidden"
            >
              {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </Container>

      {open && (
        <ul id="menu-mobile" className="border-t border-white/10 bg-bg px-5 py-3 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-muted hover:text-fg">{l.label}</a>
            </li>
          ))}
          <li>
            <a href={getSocial('email').href} className="block py-3 text-accent">{profile.email}</a>
          </li>
        </ul>
      )}
    </header>
  );
};

Nav.propTypes = { onToggleTerminal: PropTypes.func.isRequired };
export default Nav;
