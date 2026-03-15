'use client';

import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const steps = [
  {
    title: '1. Describe Your Idea',
    description: 'Enter a short prompt, select your target audience, tone, and platform.',
  },
  {
    title: '2. Generate Hooks & Script',
    description: 'AI creates multiple hook options and a structured script broken down by scene.',
  },
  {
    title: '3. Create Visuals & Voice',
    description: 'Generate scene-specific images and natural voice-overs in seconds.',
  },
  {
    title: '4. Export Your Package',
    description: 'Download scripts, captions, hashtags, images, audio, and subtitles in one ZIP.',
  },
];

export function Workflow() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-20 text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            From Concept to Content
            <br />
            <span className="text-white/50">In 4 Simple Steps</span>
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-white">
                  <span className="font-display text-xl font-bold">{index + 1}</span>
                </div>
                <div>
                  <h3 className="mb-2 font-display text-xl font-semibold text-white">
                    {step.title.replace(/^\d+\.\s/, '')}
                  </h3>
                  <p className="text-white/60">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-white/5 lg:aspect-[4/5]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20" />
            <div className="absolute inset-8 flex flex-col gap-6">
              <div className="h-16 w-full rounded-2xl bg-white/10" />
              <div className="h-32 w-full rounded-2xl bg-white/5" />
              <div className="h-32 w-full rounded-2xl bg-white/5" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
