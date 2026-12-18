import React from 'react';
import PropTypes from 'prop-types';
import Container from './Container';
import { useReveal } from '../../hooks/useReveal';

const Section = ({ id, title, kicker, children }) => {
  const ref = useReveal();
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-16 md:py-24">
      <Container>
        <div ref={ref} className="fade-in">
          <div className="mb-10 md:mb-12">
            {kicker && <p className="mb-3 font-mono text-xs uppercase tracking-wider text-accent">{kicker}</p>}
            <h2 id={`${id}-title`} className="font-display text-3xl text-fg sm:text-4xl md:text-5xl">{title}</h2>
          </div>
          {children}
        </div>
      </Container>
    </section>
  );
};

Section.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.node.isRequired,
  kicker: PropTypes.string,
  children: PropTypes.node,
};
export default Section;
