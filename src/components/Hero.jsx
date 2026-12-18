import React from 'react';
import { Download, ArrowDown, Github, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const EMAIL = 'marafonmatheus1@gmail.com';

// Stack real, agrupada por camada (mesma do README do GitHub)
const stackGroups = [
  { pt: 'Back-end', en: 'Back end', items: ['Python', 'Django', 'FastAPI', 'Flask'] },
  { pt: 'Front-end', en: 'Front end', items: ['JavaScript', 'TypeScript', 'React', 'HTML/CSS', 'Bootstrap'] },
  { pt: 'Dados & infra', en: 'Data & infra', items: ['PostgreSQL', 'Pandas', 'Streamlit', 'Airflow', 'AWS', 'Docker', 'Git'] },
];

const copy = {
  pt: {
    now: 'Agora', next: '2027', study: 'Formação',
    nowTitle: 'Estagiário Desenvolvedor Full Stack', nowSub: 'Desde mai/2025 · Setor de energia',
    nextTitle: 'Desenvolvedor Full Stack Júnior', nextSub: 'Início como CLT',
    studyTitle: 'Engenharia de Software', studySub: 'PUC-Campinas · 4º ano',
    stackTitle: 'Tecnologias',
  },
  en: {
    now: 'Now', next: '2027', study: 'Education',
    nowTitle: 'Full Stack Developer Intern', nowSub: 'Since May 2025 · Energy sector',
    nextTitle: 'Junior Full Stack Developer', nextSub: 'Starting full-time',
    studyTitle: 'Software Engineering', studySub: 'PUC-Campinas · 4th year',
    stackTitle: 'Technologies',
  },
};

const Row = ({ label, title, sub, highlight }) => (
  <div className="grid grid-cols-[4.5rem_1fr] gap-4 py-4 first:pt-0 last:pb-0">
    <span className={`font-mono text-xs pt-1 ${highlight ? 'text-accent' : 'text-muted'}`}>{label}</span>
    <div>
      <p className="font-medium text-paper">{title}</p>
      <p className="text-sm text-muted mt-0.5">{sub}</p>
    </div>
  </div>
);

const Hero = () => {
  const { t, lang } = useLanguage();
  const h = t.hero;
  const c = copy[lang];

  return (
    <section id="top" className="max-w-6xl mx-auto px-6 pt-36 pb-20">
      <div className="grid lg:grid-cols-[1.25fr_1fr] gap-12 lg:gap-16 items-center">
        <div>
          <p className="reveal inline-flex items-center gap-2 font-mono text-xs md:text-sm text-muted mb-8">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {h.badge}
          </p>

          <h1 className="reveal font-display text-5xl md:text-7xl leading-[1.05] tracking-tight text-paper" style={{ animationDelay: '.08s' }}>
            Matheus <br className="hidden md:block" /><span className="text-gradient">Marafon</span>
          </h1>
          <p className="reveal mt-4 text-xl md:text-2xl text-paper/70" style={{ animationDelay: '.14s' }}>{h.role}</p>

          <p className="reveal mt-8 max-w-xl text-lg leading-relaxed text-muted" style={{ animationDelay: '.2s' }}>{h.intro}</p>

          <div className="reveal mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: '.26s' }}>
            <a href="#projetos" className="btn-primary inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-md">
              {h.buttons.projects} <ArrowDown size={16} />
            </a>
            <a href={`${import.meta.env.BASE_URL}assets/curriculo-matheus-marafon.pdf`} download
               className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-paper rounded-md hover:border-sky hover:text-sky transition-colors">
              <Download size={16} /> {h.cta_cv}
            </a>
            <a href="https://github.com/MatheusMarafon" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
               className="p-3 border border-white/20 text-muted rounded-md hover:border-sky hover:text-sky transition-colors"><Github size={18} /></a>
            <a href={`mailto:${EMAIL}`} aria-label="Email"
               className="p-3 border border-white/20 text-muted rounded-md hover:border-sky hover:text-sky transition-colors"><Mail size={18} /></a>
          </div>
        </div>

        {/* Resumo rápido: onde estou e para onde vou */}
        <aside className="reveal spot rounded-xl p-7" style={{ animationDelay: '.3s' }} aria-label="Resumo">
          <div className="divide-y divide-white/10 [&>div]:border-white/10">
            <Row label={c.now} title={c.nowTitle} sub={c.nowSub} highlight />
            <Row label={c.next} title={c.nextTitle} sub={c.nextSub} />
            <Row label={c.study} title={c.studyTitle} sub={c.studySub} />
          </div>
          <p className="mt-6 pt-5 border-t border-white/10 flex items-center gap-2 text-sm text-muted">
            <MapPin size={14} /> Campinas, SP · Brasil
          </p>
        </aside>
      </div>

      <div className="reveal mt-20 pt-10 border-t border-white/10" style={{ animationDelay: '.36s' }}>
        <h2 className="font-mono text-xs uppercase tracking-wider text-muted mb-6">{c.stackTitle}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {stackGroups.map((g) => (
            <div key={g.pt}>
              <h3 className="text-sm text-accent mb-3">{g[lang]}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <li key={i} className="px-3 py-1 rounded-md border border-white/10 text-sm text-paper/90">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
