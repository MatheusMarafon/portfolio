import { describe, it, expect } from 'vitest';
import { featuredProjects, otherProjects } from '../data/projects';
import { skillGroups } from '../data/skills';
import { profile } from '../data/profile';

const isUrl = (u) => /^https:\/\/[^\s]+$/.test(u);

describe('dados dos projetos', () => {
  it('destaques têm os campos obrigatórios', () => {
    featuredProjects.forEach((p) => {
      expect(p.title, p.id).toBeTruthy();
      expect(p.problem, p.id).toBeTruthy();
      expect(p.stack.length, p.id).toBeGreaterThan(0);
    });
  });

  it('ids são únicos', () => {
    const ids = [...featuredProjects, ...otherProjects].map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('links externos são https válidos', () => {
    [...featuredProjects, ...otherProjects].forEach((p) => {
      [p.repo, p.live].filter(Boolean).forEach((u) => expect(isUrl(u), `${p.id}: ${u}`).toBe(true));
    });
  });

  it('não repete tecnologia dentro da mesma categoria', () => {
    skillGroups.forEach((g) => expect(new Set(g.items).size).toBe(g.items.length));
  });
});

describe('perfil', () => {
  it('tem e-mail e GitHub válidos', () => {
    expect(profile.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    expect(isUrl(profile.github)).toBe(true);
  });

  it('tem LinkedIn válido', () => {
    expect(isUrl(profile.linkedin)).toBe(true);
    expect(profile.linkedin).toContain('linkedin.com/in/');
  });
});
