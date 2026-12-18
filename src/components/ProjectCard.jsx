import React from 'react';
import PropTypes from 'prop-types';
import { ArrowUpRight, Github } from 'lucide-react';
import Card from './ui/Card';
import Tag from './ui/Tag';

const Fact = ({ label, children }) => (
  <div>
    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{label}</dt>
    <dd className="mt-1 text-sm leading-relaxed text-fg/90">{children}</dd>
  </div>
);
Fact.propTypes = { label: PropTypes.string.isRequired, children: PropTypes.node };

const ProjectCard = ({ project }) => {
  const { title, kind, problem, contribution, stack, result, image, repo, live } = project;
  return (
    <Card as="article" className="flex h-full flex-col overflow-hidden">
      {image && (
        <img src={image.src} alt={image.alt} loading="lazy" width="1280" height="720" className="aspect-video w-full object-cover object-top" />
      )}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="font-mono text-xs text-accent">{kind}</p>
        <h3 className="mt-2 font-display text-2xl text-fg md:text-3xl">{title}</h3>

        <dl className="mt-5 space-y-4">
          <Fact label="Problema">{problem}</Fact>
          {contribution && <Fact label="Minha contribuição">{contribution}</Fact>}
          {result && <Fact label="Resultado">{result}</Fact>}
        </dl>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologias">
          {stack.map((s) => <li key={s}><Tag>{s}</Tag></li>)}
        </ul>

        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6 text-sm font-medium">
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-accent hover:text-sky">
              Ver online <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          {repo && (
            <a href={repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
              <Github size={15} aria-hidden="true" /> Código
            </a>
          )}
        </div>
      </div>
    </Card>
  );
};

ProjectCard.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    kind: PropTypes.string.isRequired,
    problem: PropTypes.string.isRequired,
    contribution: PropTypes.string,
    stack: PropTypes.arrayOf(PropTypes.string).isRequired,
    result: PropTypes.string,
    image: PropTypes.shape({ src: PropTypes.string, alt: PropTypes.string }),
    repo: PropTypes.string,
    live: PropTypes.string,
  }).isRequired,
};
export default ProjectCard;
