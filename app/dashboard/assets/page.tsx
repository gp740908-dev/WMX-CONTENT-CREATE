'use client';

import { motion } from 'motion/react';
import { Search, Filter, Download, Image as ImageIcon, Mic, Type, FileArchive } from 'lucide-react';
import Image from 'next/image';

const assets = [
  { id: 1, name: 'Hero Image - Marketing', type: 'Image', size: '2.4 MB', date: '2 hours ago', icon: ImageIcon, color: 'text-accent-violet', bg: 'bg-accent-violet/10', thumbnail: 'https://picsum.photos/seed/asset1/300/300?blur=1' },
  { id: 2, title: 'Voiceover - Intro', type: 'Audio', size: '1.1 MB', date: 'Yesterday', icon: Mic, color: 'text-accent-blue', bg: 'bg-accent-blue/10', thumbnail: null },
  { id: 3, title: 'Subtitles - EN', type: 'Text', size: '45 KB', date: '3 days ago', icon: Type, color: 'text-accent-cyan', bg: 'bg-accent-cyan/10', thumbnail: null },
  { id: 4, title: 'Full Package - SaaS', type: 'Archive', size: '14.2 MB', date: '1 week ago', icon: FileArchive, color: 'text-success', bg: 'bg-success/10', thumbnail: null },
];

export default function Assets() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">Assets Library</h1>
          <p className="mt-1 text-sm sm:text-base text-text-secondary">Manage and download your generated content assets.</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search assets..."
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

      <div className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {assets.map((asset, index) => (
          <motion.div
            key={asset.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group relative overflow-hidden rounded-2xl border border-white/5 bg-surface-elevated transition-all hover:border-white/10 hover:bg-surface-raised"
          >
            <div className="relative aspect-square overflow-hidden bg-surface flex items-center justify-center">
              {asset.thumbnail ? (
                <Image
                  src={asset.thumbnail}
                  alt={asset.name || asset.title || ''}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <asset.icon className={`h-10 w-10 sm:h-16 sm:w-16 ${asset.color} opacity-50`} />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between opacity-100 sm:opacity-0 transition-opacity group-hover:opacity-100">
                <button className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white text-background transition-transform hover:scale-110">
                  <Download className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>
            </div>
            <div className="p-3 sm:p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-sm sm:text-lg font-semibold text-white line-clamp-1">{asset.name || asset.title}</h3>
                  <div className="mt-1 sm:mt-2 flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-text-muted">
                    <span className={`rounded-full px-1.5 sm:px-2 py-0.5 ${asset.bg} ${asset.color}`}>
                      {asset.type}
                    </span>
                    <span className="hidden sm:inline">•</span> {asset.size}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
