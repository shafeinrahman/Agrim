import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-gradient-to-b from-primary to-primary-silver text-on-primary border border-outline-bright shadow-card hover:opacity-95',
  secondary:
    'bg-surface-container text-on-surface border border-outline hover:border-outline-bright',
  'surface-high':
    'bg-surface-container-high text-on-surface border border-outline-bright hover:bg-surface-container-highest',
  icon:
    'min-w-[48px] bg-surface-container text-on-surface border border-outline hover:border-outline-bright',
};

export function Button({
  children,
  to,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    'min-h-[48px] rounded-md transition-all duration-state-change ease-state-change flex items-center justify-center';
  const classes = `${base} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
