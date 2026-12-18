import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LanguageProvider, useLanguage } from '../context/LanguageContext';

const Probe = () => {
  const { lang, toggleLanguage, t } = useLanguage();
  return <button onClick={toggleLanguage}>{lang}:{t.hero.role}</button>;
};

describe('LanguageContext', () => {
  it('começa em pt e alterna para en', () => {
    render(<LanguageProvider><Probe /></LanguageProvider>);
    const btn = screen.getByRole('button');
    expect(btn.textContent).toBe('pt:Desenvolvedor Full Stack');
    fireEvent.click(btn);
    expect(btn.textContent).toBe('en:Full Stack Developer');
  });
});
