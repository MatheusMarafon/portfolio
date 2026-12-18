import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import Section from '../ui/Section';
import Card from '../ui/Card';
import Tag from '../ui/Tag';
import ProjectCard from '../ProjectCard';
import { featuredProjects, otherProjects } from '../../data/projects';

const Projects = () => (
  <Section id="projetos" title="Projetos" kicker="Destaques">
    <div className="grid gap-5 lg:grid-cols-3">
      {featuredProjects.map((p) => <ProjectCard key={p.id} project={p} />)}
    </div>

    <h3 className="mb-5 mt-16 font-mono text-xs uppercase tracking-wider text-muted">Outros projetos</h3>
    <ul className="grid gap-4 md:grid-cols-2">
      {otherProjects.map((p) => (
        <li key={p.id}>
          <Card className="flex h-full flex-col p-5">
            <h4 className="font-display text-lg text-fg">{p.title}</h4>
            <p className="mt-1 text-sm leading-relaxed text-muted">{p.summary}</p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tecnologias">
              {p.stack.map((s) => <li key={s}><Tag>{s}</Tag></li>)}
            </ul>
            <div className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-4 text-sm font-medium">
              {p.demo && (
                <a href={`${import.meta.env.BASE_URL}${p.demo}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-accent hover:text-sky">
                  Demonstração simulada <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
                  <Github size={14} aria-hidden="true" /> Código
                </a>
              )}
            </div>
          </Card>
        </li>
      ))}
    </ul>
  </Section>
);

export default Projects;
