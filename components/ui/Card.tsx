import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'raised';
}

export function Card({ className, variant = 'default', ...props }: CardProps) {
  const variants = {
    default: 'bg-surface border border-white/5',
    elevated: 'bg-surface-elevated border border-white/10 shadow-none',
    raised: 'bg-surface-raised border border-white/15 shadow-none',
  };

  return (
    <div
      className={cn(
        'rounded-2xl p-6 transition-all duration-300 hover:border-white/10',
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
