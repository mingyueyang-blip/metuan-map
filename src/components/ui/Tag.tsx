interface TagProps {
  label: string;
  variant?: 'default' | 'selected' | 'disabled' | 'subtle' | 'recommended';
  onClick?: () => void;
  size?: 'sm' | 'md';
}

export default function Tag({ label, variant = 'default', onClick, size = 'md' }: TagProps) {
  const base = 'inline-flex items-center justify-center rounded-tag font-medium transition-all duration-200 whitespace-nowrap';

  const sizeClass = size === 'sm'
    ? 'px-2 py-0.5 text-xs'
    : 'px-3 py-1.5 text-sm';

  const variantClass = {
    default: 'bg-white text-text-secondary border border-border hover:border-primary/40',
    selected: 'bg-primary text-text-main border border-primary',
    disabled: 'bg-gray-100 text-gray-300 border border-gray-100 cursor-not-allowed',
    subtle: 'bg-primary-soft text-text-main border border-transparent',
    recommended: 'bg-primary-soft/60 text-primary-hover border border-dashed border-primary/50',
  }[variant];

  const cursorClass = variant === 'disabled' ? '' : onClick ? 'cursor-pointer' : '';

  return (
    <span
      className={`${base} ${sizeClass} ${variantClass} ${cursorClass}`}
      onClick={variant !== 'disabled' ? onClick : undefined}
    >
      {label}
    </span>
  );
}
