import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SectionTitle from './SectionTitle';
import Spot from './Spot';

const demo = (file) => `${import.meta.env.BASE_URL}${file}`;

// Mesma ordem de t.projects.items
const meta = [
  { repo: "https://github.com/MatheusMarafon/vetech", demo: "", tags: ["Python", "Django", "React Native"] },
  { repo: "https://github.com/MatheusMarafon/mapa-mental-ia", demo: "https://mapa-mental-ia.vercel.app/", tags: ["React", "Gemini API"] },
  { repo: "https://github.com/MatheusMarafon/bot-ccee", demo: demo("demo_ccee.html"), tags: ["Python", "Selenium"] },
  { repo: "https://github.com/MatheusMarafon/projeto-estudo", demo: "https://projeto-estudo.onrender.com/", tags: ["Django"] },
  { repo: "https://github.com/MatheusMarafon/automacao-faturas", demo: demo("demo_fatura.html"), tags: ["Python", "Regex"] },
  { repo: "https://github.com/MatheusMarafon/sistema-gestao-port", demo: "https://sistema-gestao-port.onrender.com", tags: ["JavaScript"] },
  { repo: "https://github.com/MatheusMarafon/automacao-vba", demo: demo("demo_vba.html"), tags: ["VBA", "SQL"] },
];

const Projects = () => {
  const { t, lang } = useLanguage();
  const p = t.projects;

  return (
    <section id="projetos" aria-labelledby="projetos-title" className="max-w-6xl mx-auto px-6 py-24">
      <SectionTitle id="projetos-title" kicker={p.subtitle}>{t.header.projects}</SectionTitle>

      <ul className="grid md:grid-cols-2 gap-5">
        {p.items.map((proj, i) => {
          const m = meta[i];
          const external = m.demo.startsWith('http');
          const feature = i === 0;
          return (
            <li key={proj.title} className={feature ? 'md:col-span-2' : ''}>
              <Spot className="h-full p-7 md:p-8 flex flex-col">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <a href={m.repo} target="_blank" rel="noopener noreferrer" aria-label={`${proj.title} — ${p.btn_repo}`}
                     className="text-muted hover:text-paper transition-colors"><Github size={18} /></a>
                </div>

                <h3 className={`font-display text-paper mt-4 ${feature ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>{proj.title}</h3>
                <p className="text-sm text-accent mt-1">{proj.subtitle}</p>
                <p className="mt-4 text-muted leading-relaxed flex-grow max-w-2xl">{proj.description}</p>

                {proj.my_role && (
                  <p className="mt-4 text-sm text-paper/90">
                    <span className="font-mono text-xs uppercase tracking-wider text-muted mr-2">{lang === 'en' ? 'Role' : 'Meu papel'}</span>
                    {proj.my_role}
                  </p>
                )}

                <ul className="mt-5 flex flex-wrap gap-2">
                  {m.tags.map((tag) => (
                    <li key={tag} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[11px] text-paper/80">{tag}</li>
                  ))}
                </ul>

                {m.demo && (
                  <a href={m.demo} target="_blank" rel="noopener noreferrer"
                     className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-paper transition-colors">
                    {external ? p.btn_live : p.btn_demo} <ArrowUpRight size={15} />
                  </a>
                )}
              </Spot>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Projects;
