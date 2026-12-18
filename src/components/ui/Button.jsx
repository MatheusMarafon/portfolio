import React from 'react';
import PropTypes from 'prop-types';

const base =
  'inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-colors motion-reduce:transition-none';
const variants = {
  primary: 'bg-accent text-bg hover:bg-sky',
  secondary: 'border border-white/20 text-fg hover:border-sky hover:text-sky',
  icon: 'border border-white/20 p-3 text-muted hover:border-sky hover:text-sky',
};

// Renderiza <a> quando recebe href, senão <button>
const Button = ({ variant = 'primary', href, className = '', children, ...rest }) => {
  const cls = `${variant === 'icon' ? base.replace('px-5 py-3', '') : base} ${variants[variant]} ${className}`;
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return <button className={cls} {...rest}>{children}</button>;
};

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'icon']),
  href: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node,
};
export default Button;
