import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '@/lib/utils';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  ...props 
}: ButtonProps) {
  const variants = {
    primary: 'bg-accent-violet text-white hover:bg-accent-violet/90',
    secondary: 'bg-accent-blue text-white hover:bg-accent-blue/90',
    outline: 'border border-white/10 bg-transparent hover:bg-white/5 text-text-primary',
    ghost: 'bg-transparent hover:bg-white/5 text-text-secondary hover:text-text-primary',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3.5 text-base',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className={cn(
        'rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 border border-transparent',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
