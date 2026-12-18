import React from 'react';
import { Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import EmailLink from '../ui/EmailLink';
import { profile, socials } from '../../data/profile';

const icons = { github: Github, linkedin: Linkedin, email: Mail };

const Hero = () => (
  <section id="top" aria-labelledby="hero-title" className="pb-16 pt-32 md:pb-24 md:pt-40">
    <Container>
      <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="min-w-0">
          <p className="rise mb-6 flex items-center gap-2 font-mono text-xs text-muted sm:text-sm">
            <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span>{profile.status}</span>
          </p>

          <h1 id="hero-title" className="rise font-display text-5xl leading-[1.05] tracking-tight text-fg sm:text-6xl md:text-7xl" style={{ animationDelay: '.08s' }}>
            Matheus <span className="text-gradient">Marafon</span>
          </h1>
          <p className="rise mt-4 text-xl text-fg/70 md:text-2xl" style={{ animationDelay: '.14s' }}>{profile.role}</p>

          <p className="rise mt-8 max-w-xl text-lg leading-relaxed text-muted" style={{ animationDelay: '.2s' }}>
            {profile.tagline}
          </p>

          <div className="rise mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: '.26s' }}>
            <Button href="#projetos">Ver projetos</Button>
            <Button href="#contato" variant="secondary">Falar comigo</Button>
            <Button href={`${import.meta.env.BASE_URL}${profile.cvPath}`} variant="secondary" download>
              <Download size={16} aria-hidden="true" /> Currículo
            </Button>
            {socials.map((s) => {
              const Icon = icons[s.id];
              if (s.id === 'email') {
                return <EmailLink key={s.id} as="button"><Icon size={18} aria-hidden="true" /></EmailLink>;
              }
              return (
                <Button key={s.id} href={s.href} variant="icon" aria-label={s.aria} title={s.title}>
                  <Icon size={18} aria-hidden="true" />
                </Button>
              );
            })}
          </div>
        </div>

        <aside className="rise card min-w-0 p-6 md:p-7" style={{ animationDelay: '.3s' }} aria-label="Resumo profissional">
          <dl className="divide-y divide-white/10">
            {profile.now.map((row) => (
              <div key={row.label} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 py-4 first:pt-0 last:pb-4">
                <dt className={`pt-1 font-mono text-xs ${row.highlight ? 'text-accent' : 'text-muted'}`}>{row.label}</dt>
                <dd>
                  <p className="font-medium text-fg">{row.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{row.sub}</p>
                </dd>
              </div>
            ))}
          </dl>
          <p className="flex items-center gap-2 border-t border-white/10 pt-5 text-sm text-muted">
            <MapPin size={14} aria-hidden="true" /> {profile.location}
          </p>
        </aside>
      </div>
    </Container>
  </section>
);

export default Hero;
