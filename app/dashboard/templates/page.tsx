'use client';

import { motion } from 'motion/react';
import { Search, Filter, Play, Layers, FileText, ImageIcon, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const templates = [
  { id: 1, title: 'Viral Hook Formula', type: 'Shorts/Reels', category: 'Growth', icon: Play, color: 'text-accent-violet', bg: 'bg-accent-violet/10', thumbnail: 'https://picsum.photos/seed/template1/300/400?blur=1' },
  { id: 2, title: 'Educational Carousel', type: 'Instagram', category: 'Educational', icon: Layers, color: 'text-accent-blue', bg: 'bg-accent-blue/10', thumbnail: 'https://picsum.photos/seed/template2/300/400?blur=1' },
  { id: 3, title: 'Product Launch Teaser', type: 'YouTube', category: 'Promo', icon: FileText, color: 'text-accent-cyan', bg: 'bg-accent-cyan/10', thumbnail: 'https://picsum.photos/seed/template3/300/400?blur=1' },
  { id: 4, title: 'Behind the Scenes', type: 'TikTok', category: 'Vlog', icon: ImageIcon, color: 'text-success', bg: 'bg-success/10', thumbnail: 'https://picsum.photos/seed/template4/300/400?blur=1' },
  { id: 5, title: 'Client Testimonial', type: 'LinkedIn', category: 'Social Proof', icon: FileText, color: 'text-accent-violet', bg: 'bg-accent-violet/10', thumbnail: 'https://picsum.photos/seed/template5/300/400?blur=1' },
  { id: 6, title: 'Weekly Roundup', type: 'Newsletter', category: 'Summary', icon: Layers, color: 'text-accent-cyan', bg: 'bg-accent-cyan/10', thumbnail: 'https://picsum.photos/seed/template6/300/400?blur=1' },
];

export default function Templates() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">Templates</h1>
          <p className="mt-1 text-sm sm:text-base text-text-secondary">Start faster with pre-built content formulas.</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search templates..."
            className="h-10 w-full rounded-xl border border-white/10 bg-surface px-10 text-sm text-white placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
          />
        </div>
        <div className="flex items-center gap-3">
          <button className="flex h-10 w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/10 bg-surface px-4 text-sm font-medium text-text-secondary transition-colors hover:bg-white/5 hover:text-white">
            <Filter className="h-4 w-4" />
            Filter
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {templates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group relative overflow-hidden rounded-2xl border border-white/5 bg-surface-elevated transition-all hover:border-white/10 hover:bg-surface-raised"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-surface">
              <Image
                src={template.thumbnail}
                alt={template.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
              
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                <span className={`rounded-full px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium ${template.bg} ${template.color} backdrop-blur-md`}>
                  {template.category}
                </span>
              </div>

              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                <h3 className="font-display text-base sm:text-lg font-semibold text-white line-clamp-2">{template.title}</h3>
                <div className="mt-1 sm:mt-2 flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-text-muted">
                  <template.icon className="h-3 w-3" />
                  {template.type}
                </div>
                
                <Link
                  href={`/dashboard/new?template=${template.id}`}
                  className="mt-3 sm:mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-white opacity-100 sm:opacity-0 backdrop-blur-md transition-all sm:group-hover:opacity-100 hover:bg-white/20"
                >
                  Use Template
                  <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
