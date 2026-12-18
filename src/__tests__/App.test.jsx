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

  it('não exibe LinkedIn enquanto não houver URL', () => {
    render(<App />);
    if (profile.linkedin === null) expect(screen.queryByLabelText('LinkedIn')).toBeNull();
  });
});
