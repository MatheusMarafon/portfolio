import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import SectionTitle from './SectionTitle';

const Timeline = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="jornada" aria-labelledby="jornada-title" className="max-w-6xl mx-auto px-6 py-24">
      <SectionTitle id="jornada-title">{t.timeline.title} <span className="text-gradient">{t.timeline.title_highlight}</span></SectionTitle>

      <ol className="relative border-l border-white/15 ml-2 space-y-10">
        {t.timeline.items.map((item, i) => (
          <li key={i} className="relative pl-8 md:pl-10">
            <span
              className={`absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 ${
                item.upcoming ? 'border-accent bg-ink' : 'border-sky bg-sky'
              }`}
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-sm text-accent">{item.year}</span>
              {item.upcoming && (
                <span className="font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/10 text-accent">
                  {lang === 'en' ? 'next' : 'próximo'}
                </span>
              )}
            </div>
            <h3 className="font-display text-xl md:text-2xl text-paper mt-1">{item.title}</h3>
            <p className="text-sm text-muted mt-1">{item.subtitle}</p>
            <p className="mt-3 text-muted leading-relaxed max-w-2xl">{item.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Timeline;
