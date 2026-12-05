const VARIANT_CLASSES = {
  elevated:
    'min-w-0 w-full max-w-full overflow-hidden rounded-lg bg-surface-container border border-outline p-4 sm:p-gutter-lg shadow-card',
  highlight:
    'min-w-0 w-full max-w-full overflow-hidden rounded-lg bg-surface-container border border-outline-bright p-4 sm:p-gutter-lg shadow-card',
  interactive:
    'min-w-0 w-full max-w-full overflow-hidden rounded-lg bg-surface-container border border-outline p-4 sm:p-gutter-lg shadow-card transition-colors duration-state-change ease-state-change hover:bg-surface-container-high hover:border-outline-bright',
  subtle:
    'min-w-0 w-full max-w-full overflow-hidden rounded-lg bg-surface-container-high border border-outline p-3 sm:p-gutter-md',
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
