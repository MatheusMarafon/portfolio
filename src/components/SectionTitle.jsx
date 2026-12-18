import React from 'react';

const SectionTitle = ({ id, children, kicker }) => (
  <div className="mb-12">
    {kicker && <p className="font-mono text-xs uppercase tracking-wider text-accent mb-3">{kicker}</p>}
    <h2 id={id} className="font-display text-4xl md:text-5xl text-paper">{children}</h2>
  </div>
);

export default SectionTitle;
