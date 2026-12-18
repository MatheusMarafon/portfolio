import React from 'react';
import PropTypes from 'prop-types';

const Container = ({ className = '', children }) => (
  <div className={`mx-auto w-full max-w-6xl px-5 sm:px-6 ${className}`}>{children}</div>
);

Container.propTypes = { className: PropTypes.string, children: PropTypes.node };
export default Container;
