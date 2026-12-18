import React from 'react';
import Section from '../ui/Section';
import { profile } from '../../data/profile';

const About = () => (
  <Section id="sobre" title="Sobre mim">
    <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
      {profile.about.map((p) => <p key={p}>{p}</p>)}
    </div>
  </Section>
);

export default About;
