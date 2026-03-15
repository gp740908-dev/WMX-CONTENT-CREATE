'use client';

import { motion } from 'motion/react';
import { Search, Filter, MoreVertical, Clock, Play, Layers, FileText, ImageIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const projects = [
  { id: 1, title: 'AI Marketing Strategy 2026', type: 'YouTube Package', date: '2 hours ago', status: 'Draft', icon: FileText, color: 'text-accent-cyan', bg: 'bg-accent-cyan/10', thumbnail: 'https://picsum.photos/seed/project1/300/200?blur=1' },
  { id: 2, title: 'Top 5 SaaS Tools', type: 'Instagram Reel', date: 'Yesterday', status: 'Completed', icon: Play, color: 'text-accent-violet', bg: 'bg-accent-violet/10', thumbnail: 'https://picsum.photos/seed/project2/300/200?blur=1' },
  { id: 3, title: 'How to Build an Audience', type: 'Carousel', date: '3 days ago', status: 'Completed', icon: Layers, color: 'text-accent-blue', bg: 'bg-accent-blue/10', thumbnail: 'https://picsum.photos/seed/project3/300/200?blur=1' },
  { id: 4, title: 'Design System Basics', type: 'Repurpose', date: '1 week ago', status: 'Draft', icon: ImageIcon, color: 'text-success', bg: 'bg-success/10', thumbnail: 'https://picsum.photos/seed/project4/300/200?blur=1' },
  { id: 5, title: 'Product Launch Teaser', type: 'TikTok', date: '2 weeks ago', status: 'Completed', icon: Play, color: 'text-accent-violet', bg: 'bg-accent-violet/10', thumbnail: 'https://picsum.photos/seed/project5/300/200?blur=1' },
  { id: 6, title: 'Weekly Newsletter Promo', type: 'LinkedIn Post', date: '1 month ago', status: 'Completed', icon: FileText, color: 'text-accent-cyan', bg: 'bg-accent-cyan/10', thumbnail: 'https://picsum.photos/seed/project6/300/200?blur=1' },
];

export default function Projects() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">Projects</h1>
          <p className="mt-1 text-sm sm:text-base text-text-secondary">Manage and organize your content packages.</p>
        </div>
        <Link
          href="/dashboard/new"
          className="flex h-10 w-full sm:w-auto items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-background transition-transform hover:scale-105"
        >
          New Project
        </Link>
      </div>

      <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search projects..."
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

      <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="group relative overflow-hidden rounded-2xl border border-white/5 bg-surface-elevated transition-all hover:border-white/10 hover:bg-surface-raised"
          >
            <div className="relative aspect-video overflow-hidden bg-surface">
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between">
                <span className="flex items-center gap-1 sm:gap-1.5 rounded-full bg-white/20 px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium text-white backdrop-blur-md">
                  <project.icon className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                  {project.type}
                </span>
                <span className={`rounded-full px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium ${
                  project.status === 'Completed' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
                } backdrop-blur-md`}>
                  {project.status}
                </span>
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-white line-clamp-1">{project.title}</h3>
                  <div className="mt-1 sm:mt-2 flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-text-muted">
                    <Clock className="h-3 w-3" />
                    {project.date}
                  </div>
                </div>
                <button className="relative z-20 text-text-muted hover:text-white transition-colors">
                  <MoreVertical className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>
            </div>
            <Link href="/dashboard/workspace" className="absolute inset-0 z-10" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
