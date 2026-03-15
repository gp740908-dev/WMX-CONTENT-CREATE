'use client';

import { motion } from 'motion/react';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-20 lg:pt-32 lg:pb-32">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[120px]" />
      
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-8 flex max-w-fit items-center gap-2 rounded-full border border-white/5 bg-surface px-4 py-1.5 text-sm font-medium text-text-secondary backdrop-blur-md"
        >
          <Sparkles className="h-4 w-4 text-accent-violet" />
          <span>The New Standard in AI Content</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mb-8 max-w-4xl font-display text-5xl font-bold tracking-tight text-text-primary sm:text-7xl lg:text-8xl"
        >
          Create Premium Content <br />
          <span className="text-text-secondary">At The Speed of Thought</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mb-12 max-w-2xl text-lg text-text-secondary sm:text-xl"
        >
          WMX is the high-end AI workspace for creators and brands. Generate scripts, visuals, and social assets in one seamless workflow.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/register"
            className="group flex h-14 items-center gap-2 rounded-xl bg-text-primary px-8 text-base font-semibold text-background transition-all hover:scale-105 hover:bg-white/90"
          >
            Get Started
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <button className="flex h-14 items-center gap-2 rounded-xl border border-white/5 bg-surface px-8 text-base font-semibold text-text-primary backdrop-blur-md transition-all hover:bg-surface-elevated">
            Watch Demo
          </button>
        </motion.div>

        {/* Dashboard Preview Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="relative mt-20 mx-auto max-w-5xl"
        >
          <div className="rounded-2xl border border-white/10 bg-white/5 p-2 shadow-2xl backdrop-blur-xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-black">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20" />
              {/* Simulated UI */}
              <div className="absolute inset-4 rounded-lg border border-white/10 bg-black/40 backdrop-blur-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="h-6 w-32 rounded bg-white/10" />
                  <div className="h-8 w-24 rounded-full bg-white/10" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-32 rounded-lg bg-white/5" />
                  <div className="h-32 rounded-lg bg-white/5" />
                  <div className="h-32 rounded-lg bg-white/5" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
