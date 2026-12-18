import React from 'react';
import PropTypes from 'prop-types';

const Tag = ({ children }) => (
  <span className="inline-block rounded-md border border-white/10 px-2.5 py-1 text-xs text-fg/90">{children}</span>
);

Tag.propTypes = { children: PropTypes.node };
export default Tag;
