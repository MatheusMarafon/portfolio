import React from 'react';
import Section from '../ui/Section';
import Card from '../ui/Card';
import Tag from '../ui/Tag';
import { skillGroups } from '../../data/skills';

const Skills = () => (
  <Section id="skills" title="Tecnologias" kicker="O que eu uso">
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map((g) => (
        <Card key={g.title} className="p-6">
          <h3 className="text-sm font-semibold text-accent">{g.title}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {g.items.map((i) => <li key={i}><Tag>{i}</Tag></li>)}
          </ul>
        </Card>
      ))}
    </div>
  </Section>
);

export default Skills;
