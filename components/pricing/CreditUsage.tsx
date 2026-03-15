'use client';

import { motion } from 'motion/react';
import { Coins, Image as ImageIcon, Mic, Video } from 'lucide-react';
import { Card } from '@/components/ui/Card';

const usages = [
  {
    icon: Coins,
    title: 'Text Generation',
    description: 'Hooks, Scripts, SEO, Captions',
    cost: '1 Credit per generation',
  },
  {
    icon: ImageIcon,
    title: 'Image Generation',
    description: '720p to 4K Visual Prompts',
    cost: '5 Credits per image',
  },
  {
    icon: Mic,
    title: 'Voice-Over (TTS)',
    description: 'Premium & Ultra-Realistic Voices',
    cost: '10 Credits per minute',
  },
  {
    icon: Video,
    title: 'Video Export',
    description: 'Final rendered MP4 assets',
    cost: '20 Credits per export',
  },
];

export function CreditUsage() {
  return (
    <section className="px-6 py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -z-10 h-[400px] w-[600px] -translate-y-1/2 translate-x-1/3 rounded-full bg-accent-blue/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl"
          >
            How Credits Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-text-secondary"
          >
            WMX operates on a simple credit system. You only pay for what you generate.
          </motion.p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {usages.map((usage, index) => (
            <motion.div
              key={usage.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col items-center text-center p-8 border-white/5 bg-surface/50 backdrop-blur-sm hover:bg-surface-elevated transition-colors">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-elevated text-accent-cyan">
                  <usage.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold text-text-primary">{usage.title}</h3>
                <p className="mb-4 text-sm text-text-secondary flex-1">{usage.description}</p>
                <div className="rounded-full bg-accent-cyan/10 px-4 py-1.5 text-sm font-medium text-accent-cyan">
                  {usage.cost}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
