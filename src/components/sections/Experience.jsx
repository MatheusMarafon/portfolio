import React from 'react';
import Section from '../ui/Section';
import Card from '../ui/Card';
import { experience, education, certificates, studyTracks } from '../../data/experience';

const Experience = () => (
  <Section id="experiencia" title="Experiência e formação" kicker="Trajetória">
    <ol className="relative ml-2 space-y-10 border-l border-white/15">
      {experience.map((item) => (
        <li key={item.title} className="relative pl-8">
          <span
            aria-hidden="true"
            className={`absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 ${item.upcoming ? 'border-accent bg-bg' : 'border-sky bg-sky'}`}
          />
          <p className="flex items-center gap-3 font-mono text-sm text-accent">
            {item.period}
            {item.upcoming && <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[11px] uppercase tracking-wider">próximo</span>}
          </p>
          <h3 className="mt-1 font-display text-xl text-fg md:text-2xl">{item.title}</h3>
          <p className="mt-1 text-sm text-muted">{item.place}</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">{item.description}</p>
          {item.highlights && (
            <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 leading-relaxed text-muted marker:text-accent">
              {item.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          )}
          {item.stack && <p className="mt-3 font-mono text-xs text-muted">{item.stack.join(' · ')}</p>}
        </li>
      ))}
      <li className="relative pl-8">
        <span aria-hidden="true" className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-sky bg-sky" />
        <p className="font-mono text-sm text-accent">{education.period}</p>
        <h3 className="mt-1 font-display text-xl text-fg md:text-2xl">{education.course}</h3>
        <p className="mt-1 text-sm text-muted">{education.place}</p>
      </li>
    </ol>

    <div className="mt-16 grid gap-10 md:grid-cols-2">
      <div>
        <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-muted">Certificados</h3>
        <ul className="space-y-4">
          {certificates.map((c) => (
            <li key={c.title}>
              <Card className="p-5">
                <p className="font-display text-lg leading-snug text-fg">{c.title}</p>
                <p className="mt-2 text-sm text-accent">{c.issuer}</p>
                <p className="mt-1 font-mono text-xs text-muted">{c.hours} · {c.year}</p>
              </Card>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-muted">Trilhas de estudo</h3>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {studyTracks.map((t) => (
            <li key={t.title} className="flex items-baseline justify-between gap-4 py-3">
              <span className="text-fg/90">{t.title}</span>
              <span className={`shrink-0 font-mono text-xs ${t.status === 'concluído' ? 'text-accent' : 'text-muted'}`}>{t.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
);

export default Experience;
