import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';
import { featuredProjects } from '../data/projects';
import { profile } from '../data/profile';

describe('App', () => {
  it('renderiza landmarks e as seções principais', () => {
    render(<App />);
    expect(screen.getByRole('main')).toBeTruthy();
    expect(screen.getByRole('banner')).toBeTruthy();
    expect(screen.getByRole('contentinfo')).toBeTruthy();
    ['Sobre mim', 'Tecnologias', 'Projetos', 'Experiência e formação'].forEach((name) =>
      expect(screen.getByRole('heading', { level: 2, name })).toBeTruthy()
    );
    expect(screen.getByRole('heading', { level: 1 })).toBeTruthy();
  });

  it('mostra um card para cada projeto em destaque', () => {
    render(<App />);
    featuredProjects.forEach((p) => expect(screen.getByRole('heading', { level: 3, name: p.title })).toBeTruthy());
  });

  it('exibe o LinkedIn no topo, no contato e no rodapé, com rel seguro', () => {
    const { container } = render(<App />);
    const links = [...container.querySelectorAll(`a[href="${profile.linkedin}"]`)];
    expect(links.length).toBe(3);
    links.forEach((a) => {
      expect(a.getAttribute('target')).toBe('_blank');
      expect(a.getAttribute('rel')).toBe('noopener noreferrer');
    });
  });

  it('não menciona projetos removidos', () => {
    const { container } = render(<App />);
    expect(container.textContent).not.toMatch(/CCEE|Extrator de faturas/i);
  });
});
