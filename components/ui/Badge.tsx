import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'violet' | 'blue' | 'cyan' | 'neutral';
}

export function Badge({ className, variant = 'neutral', ...props }: BadgeProps) {
  const variants = {
    violet: 'bg-accent-violet/10 text-accent-violet border-accent-violet/20',
    blue: 'bg-accent-blue/10 text-accent-blue border-accent-blue/20',
    cyan: 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20',
    neutral: 'bg-white/5 text-text-secondary border-white/10',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium',
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
