'use client';

import { motion } from 'motion/react';
import { Sparkles, Image as ImageIcon, Mic, FileText, Share2, Layers } from 'lucide-react';

const features = [
  {
    icon: <FileText className="h-6 w-6 text-accent-violet" />,
    title: 'Script & Storytelling',
    description: 'Generate emotionally strong, educational, persuasive, or storytelling-driven content in multiple languages.',
  },
  {
    icon: <ImageIcon className="h-6 w-6 text-accent-blue" />,
    title: 'AI Visual Generator',
    description: 'Create visuals per scene with consistent style direction. Photorealistic, 3D render, cinematic, and more.',
  },
  {
    icon: <Mic className="h-6 w-6 text-accent-cyan" />,
    title: 'Smart TTS Voice-over',
    description: 'Generate natural voice-overs with different personalities, tones, and speeds to match your brand.',
  },
  {
    icon: <Share2 className="h-6 w-6 text-success" />,
    title: 'Multi-Platform Ready',
    description: 'Support multiple aspect ratios for Reels, TikTok, Shorts, Instagram Feed, and YouTube formats.',
  },
  {
    icon: <Layers className="h-6 w-6 text-warning" />,
    title: 'Automatic Branding',
    description: 'Apply your logo, brand colors, typography, and brand tone automatically to every generated asset.',
  },
  {
    icon: <Sparkles className="h-6 w-6 text-danger" />,
    title: 'YouTube Growth Kit',
    description: 'Get click-worthy titles, SEO descriptions, tags, hashtags, and thumbnail copy instantly.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-black">
      <div className="container mx-auto px-6">
        <div className="mb-20 text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Everything You Need to Create
            <br />
            <span className="text-white/50">Without the Overwhelm</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/60">
            A complete creative production studio in your browser. From idea to final export in minutes, not days.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 transition-all hover:bg-white/10"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                {feature.icon}
              </div>
              <h3 className="mb-3 font-display text-xl font-semibold text-white">
                {feature.title}
              </h3>
              <p className="text-white/60 leading-relaxed">
                {feature.description}
              </p>
              
              <div className="absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-indigo-500/10 blur-[50px] transition-opacity group-hover:opacity-100 opacity-0" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
