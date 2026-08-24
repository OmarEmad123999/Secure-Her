import React from 'react';
import PropTypes from 'prop-types';

export function Card({ 
  children, 
  className = '', 
  hoverable = false, 
  glow = false,
  onClick,
  ...props 
}) {
  const baseStyles = 'overflow-hidden rounded-[1.75rem] border border-border bg-white transition-colors dark:border-slate-800 dark:bg-slate-900';
  const hoverStyles = hoverable ? 'cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-primary/30 dark:hover:border-primary/35' : 'shadow-sm';
  const glowStyles = glow ? 'shadow-glow border-primary/20' : '';

  return (
    <div 
      className={`${baseStyles} ${hoverStyles} ${glowStyles} ${className}`} 
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
}

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  hoverable: PropTypes.bool,
  glow: PropTypes.bool,
  onClick: PropTypes.func,
};

export default Card;
