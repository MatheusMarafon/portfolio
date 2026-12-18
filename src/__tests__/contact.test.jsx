import React from 'react';
import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import App from '../App';
import { profile, socials } from '../data/profile';
import { chatbot } from '../data/chatbot';

const LINKEDIN = 'https://www.linkedin.com/in/matheus-ribeiro-marafon-220953286/';

describe('links de contato', () => {
  it('LinkedIn e e-mail vêm de profile e têm os valores esperados', () => {
    expect(profile.linkedin).toBe(LINKEDIN);
    expect(socials.find((s) => s.id === 'email').href).toBe(`mailto:${profile.email}`);
  });

  it('cada link tem aria-label descritivo e title', () => {
    socials.forEach((s) => {
      expect(s.aria.length).toBeGreaterThan(s.label.length);
      expect(s.title).toBeTruthy();
    });
  });

  it('topo, contato e rodapé repetem GitHub, LinkedIn e e-mail com atributos corretos', () => {
    const { container } = render(<App />);
    socials.forEach((s) => {
      const links = [...container.querySelectorAll(`a[href="${s.href}"]`)].filter((a) => a.getAttribute('aria-label') === s.aria);
      expect(links.length).toBeGreaterThanOrEqual(3);
      links.forEach((a) => {
        expect(a.getAttribute('title')).toBe(s.title);
        if (/^https?:/.test(s.href)) {
          expect(a.getAttribute('target')).toBe('_blank');
          expect(a.getAttribute('rel')).toBe('noopener noreferrer');
        }
      });
    });
  });

  it('não há URL de contato solta nos componentes', () => {
    const files = ['Hero', 'Contact', 'Footer'].map((n) => readFileSync(`src/components/sections/${n}.jsx`, 'utf8'));
    files.forEach((src) => {
      expect(src).not.toMatch(/linkedin\.com|github\.com|@gmail/);
      expect(src).not.toMatch(/mailto:\$\{/);
    });
  });

  it('JSON-LD do index.html bate com profile (sameAs e email)', () => {
    const html = readFileSync('index.html', 'utf8');
    const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    expect(ld.email).toBe(profile.email);
    expect(ld.sameAs).toContain(profile.github);
    expect(ld.sameAs).toContain(profile.linkedin);
  });

  it('chatbot de contato cita e-mail e LinkedIn', () => {
    const answer = chatbot.options.find((o) => o.label === 'Contato').answer;
    expect(answer).toContain(profile.email);
    expect(answer).toContain(profile.linkedin);
  });
});
