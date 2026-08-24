import React from 'react';
import PropTypes from 'prop-types';

export function Badge({ 
  children, 
  variant = 'primary', 
  className = '', 
}) {
  const baseStyles = 'inline-flex items-center justify-center px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full';
  
  const variants = {
    primary: 'bg-primary/10 text-primary',
    secondary: 'bg-secondary/10 text-secondary',
    success: 'bg-green-100 text-green-800 dark:bg-green-500/15 dark:text-green-200',
    warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-500/15 dark:text-yellow-200',
    danger: 'bg-accent/10 text-accent-dark dark:bg-accent/20 dark:text-rose-200',
    neutral: 'border border-border bg-surface-secondary text-text-secondary dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300',
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}

Badge.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'success', 'warning', 'danger', 'neutral']),
  className: PropTypes.string,
};

export default Badge;
