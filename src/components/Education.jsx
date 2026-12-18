import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionTitle from './SectionTitle';
import Spot from './Spot';

const statusLabel = {
  pt: { completed: 'concluído', progress: 'em andamento', future: 'planejado' },
  en: { completed: 'done', progress: 'in progress', future: 'planned' },
};

const Education = () => {
  const { t, lang } = useLanguage();
  const e = t.education;

  return (
    <section id="estudos" aria-labelledby="estudos-title" className="max-w-6xl mx-auto px-6 py-24">
      <SectionTitle id="estudos-title" kicker={e.subtitle}>{e.title}</SectionTitle>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted mb-4">{e.badge}</h3>
          <ul className="space-y-4">
            {e.academic.map((item) => (
              <li key={item.course}>
                <Spot as="a" href={item.link} target="_blank" rel="noopener noreferrer" className="group block p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-lg text-paper group-hover:text-accent transition-colors">{item.course}</span>
                    <ArrowUpRight size={16} className="mt-1 shrink-0 text-muted group-hover:text-accent transition-colors" />
                  </div>
                  <p className="font-mono text-xs text-muted mt-1">{item.year}</p>
                  <p className="text-muted mt-2 leading-relaxed">{item.description}</p>
                </Spot>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted mb-4">Roadmap</h3>
          <ol className="space-y-4">
            {e.roadmap.map((step) => (
              <li key={step.title} className="px-6 py-4 rounded-2xl border border-white/[0.07] bg-ink/40">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-lg text-paper">{step.title}</span>
                  <span className={`font-mono text-xs ${step.status === 'progress' ? 'text-accent' : 'text-muted'}`}>
                    {statusLabel[lang][step.status]}
                  </span>
                </div>
                <p className="text-muted mt-1">{step.description}</p>
                <p className="font-mono text-xs text-muted mt-2">{step.stack.join(' · ')}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-16">
        <h3 className="font-mono text-xs uppercase tracking-wider text-muted mb-4">{e.certificates_title}</h3>
        <ul className="grid md:grid-cols-2 gap-4">
          {e.certificates.map((c) => (
            <li key={c.course} className="spot rounded-xl p-6">
              <p className="font-display text-lg text-paper leading-snug">{c.course}</p>
              <p className="text-sm text-accent mt-2">{c.institution}</p>
              <p className="font-mono text-xs text-muted mt-1">{c.hours} · {c.year}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Education;
