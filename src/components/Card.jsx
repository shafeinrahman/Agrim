const VARIANT_CLASSES = {
  elevated:
    'rounded-lg bg-surface-container border border-outline p-gutter-lg shadow-card',
  highlight:
    'rounded-lg bg-surface-container border border-outline-bright p-gutter-lg shadow-card',
  interactive:
    'rounded-lg bg-surface-container border border-outline p-gutter-lg shadow-card transition-colors duration-state-change ease-state-change hover:bg-surface-container-high hover:border-outline-bright',
  subtle:
    'rounded-lg bg-surface-container-high border border-outline p-gutter-md',
};

export function Card({
  children,
  variant = 'elevated',
  as: Component = 'article',
  className = '',
  ...props
}) {
  return (
    <Component
      className={`${VARIANT_CLASSES[variant] || VARIANT_CLASSES.elevated} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
