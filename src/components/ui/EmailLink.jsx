import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import Button from './Button';
import { getSocial, profile } from '../../data/profile';

// Link mailto que também copia o endereço. Sem cliente de e-mail configurado o navegador
// não faz nada ao abrir mailto:, então a cópia garante um retorno visível ao visitante.
const copy = async (text) => {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* sem permissão: segue sem copiar */
  }
  return false;
};

const EmailLink = ({ as = 'link', className = '', children }) => {
  const social = getSocial('email');
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = async () => {
    if (await copy(profile.email)) {
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2500);
    }
  };

  const props = { href: social.href, 'aria-label': social.aria, title: social.title, onClick };

  return (
    <span className="relative inline-flex">
      {as === 'button' ? (
        <Button variant="icon" className={className} {...props}>{children}</Button>
      ) : (
        <a className={className} {...props}>{children}</a>
      )}
      <span
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute left-1/2 top-full z-10 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-surface px-3 py-1.5 text-xs text-accent transition-opacity motion-reduce:transition-none ${copied ? 'opacity-100' : 'opacity-0'}`}
      >
        {copied ? 'E-mail copiado' : ''}
      </span>
    </span>
  );
};

EmailLink.propTypes = {
  as: PropTypes.oneOf(['link', 'button']),
  className: PropTypes.string,
  children: PropTypes.node,
};
export default EmailLink;
