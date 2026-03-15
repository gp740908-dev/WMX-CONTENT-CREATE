'use client';

import { motion } from 'motion/react';
import { Sparkles, ShoppingBag, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

interface ProjectModeSelectorProps {
  selectedMode: 'general' | 'affiliate' | null;
  onSelect: (mode: 'general' | 'affiliate') => void;
}

export function ProjectModeSelector({ selectedMode, onSelect }: ProjectModeSelectorProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onSelect('general')}
        className="cursor-pointer"
      >
        <Card className={cn(
          "h-full p-8 transition-all duration-300 border-2",
          selectedMode === 'general' 
            ? "border-accent-violet bg-surface-elevated shadow-[0_0_30px_rgba(139,92,246,0.15)]" 
            : "border-white/5 bg-surface hover:border-white/10"
        )}>
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-violet to-accent-blue">
            <Sparkles className="h-7 w-7 text-white" />
          </div>
          <h3 className="mb-3 font-display text-2xl font-bold text-text-primary">General Content</h3>
          <p className="mb-6 text-sm text-text-secondary leading-relaxed">
            Perfect for educational content, storytelling, brand awareness, and general social media posts.
          </p>
          <ul className="space-y-2 text-sm text-text-muted mb-8">
            <li className="flex items-center gap-2">• Educational & Value-driven</li>
            <li className="flex items-center gap-2">• Storytelling & Narrative</li>
            <li className="flex items-center gap-2">• Brand building content</li>
          </ul>
          <div className={cn(
            "flex items-center gap-2 text-sm font-semibold transition-colors",
            selectedMode === 'general' ? "text-accent-violet" : "text-text-muted"
          )}>
            Select Mode <ArrowRight className="h-4 w-4" />
          </div>
        </Card>
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onSelect('affiliate')}
        className="cursor-pointer"
      >
        <Card className={cn(
          "h-full p-8 transition-all duration-300 border-2",
          selectedMode === 'affiliate' 
            ? "border-accent-cyan bg-surface-elevated shadow-[0_0_30px_rgba(6,182,212,0.15)]" 
            : "border-white/5 bg-surface hover:border-white/10"
        )}>
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-cyan to-accent-blue">
            <ShoppingBag className="h-7 w-7 text-white" />
          </div>
          <h3 className="mb-3 font-display text-2xl font-bold text-text-primary">Affiliate Product</h3>
          <p className="mb-6 text-sm text-text-secondary leading-relaxed">
            Designed for product reviews, UGC style promos, hard/soft selling, and marketplace CTA content.
          </p>
          <ul className="space-y-2 text-sm text-text-muted mb-8">
            <li className="flex items-center gap-2">• Product-aware generation</li>
            <li className="flex items-center gap-2">• Upload product & model assets</li>
            <li className="flex items-center gap-2">• Sales-optimized hooks & CTA</li>
          </ul>
          <div className={cn(
            "flex items-center gap-2 text-sm font-semibold transition-colors",
            selectedMode === 'affiliate' ? "text-accent-cyan" : "text-text-muted"
          )}>
            Select Mode <ArrowRight className="h-4 w-4" />
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
