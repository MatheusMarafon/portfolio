import React from 'react';

// Card simples (estilo em .spot, index.css)
const Spot = ({ as: Tag = 'div', className = '', children, ...rest }) => (
  <Tag className={`spot rounded-xl ${className}`} {...rest}>{children}</Tag>
);

export default Spot;
