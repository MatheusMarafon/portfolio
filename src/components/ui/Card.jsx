import React from 'react';
import PropTypes from 'prop-types';

const Card = ({ as: Tag = 'div', className = '', children, ...rest }) => (
  <Tag className={`card ${className}`} {...rest}>{children}</Tag>
);

Card.propTypes = { as: PropTypes.elementType, className: PropTypes.string, children: PropTypes.node };
export default Card;
