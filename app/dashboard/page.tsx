'use client';

import { motion } from 'motion/react';
import { 
  Play, 
  Image as ImageIcon, 
  FileText, 
  Layers, 
  ArrowRight,
  Clock,
  MoreVertical
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const quickActions = [
  { title: 'Create Reel / Shorts', icon: Play, color: 'text-accent-violet', bg: 'bg-accent-violet/10', href: '/dashboard/new?type=reel' },
  { title: 'Create Carousel', icon: Layers, color: 'text-accent-blue', bg: 'bg-accent-blue/10', href: '/dashboard/new?type=carousel' },
  { title: 'YouTube Package', icon: FileText, color: 'text-accent-cyan', bg: 'bg-accent-cyan/10', href: '/dashboard/new?type=youtube' },
  { title: 'Repurpose Content', icon: ImageIcon, color: 'text-success', bg: 'bg-success/10', href: '/dashboard/new?type=repurpose' },
];

const recentProjects = [
  { id: 1, title: 'AI Marketing Strategy 2026', type: 'YouTube Package', date: '2 hours ago', status: 'Draft', thumbnail: 'https://picsum.photos/seed/project1/300/200?blur=1' },
  { id: 2, title: 'Top 5 SaaS Tools', type: 'Instagram Reel', date: 'Yesterday', status: 'Completed', thumbnail: 'https://picsum.photos/seed/project2/300/200?blur=1' },
  { id: 3, title: 'How to Build an Audience', type: 'Carousel', date: '3 days ago', status: 'Completed', thumbnail: 'https://picsum.photos/seed/project3/300/200?blur=1' },
];

export default function DashboardHome() {
  return (
    <div className="space-y-8 sm:space-y-12">
      {/* Welcome Section */}
      <section>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Welcome back, John
            </h1>
            <p className="mt-2 text-sm sm:text-base text-text-secondary">
              You have 145 credits remaining. Let&apos;s create something amazing today.
            </p>
          </div>
          <Link
            href="/dashboard/new"
            className="flex h-10 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-background transition-transform hover:scale-105"
          >
            New Project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </section>

      {/* Quick Actions */}
      <section>
        <h2 className="mb-4 sm:mb-6 font-display text-lg sm:text-xl font-semibold text-white">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {quickActions.map((action, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={action.href}
                className="group flex h-full flex-col items-center justify-center gap-3 sm:gap-4 rounded-2xl border border-white/5 bg-surface-elevated p-4 sm:p-6 text-center transition-all hover:border-white/10 hover:bg-surface-raised"
              >
                <div className={`flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-xl ${action.bg} transition-transform group-hover:scale-110`}>
                  <action.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${action.color}`} />
                </div>
                <span className="text-xs sm:text-sm font-medium text-white">{action.title}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent Projects */}
      <section>
        <div className="mb-4 sm:mb-6 flex items-center justify-between">
          <h2 className="font-display text-lg sm:text-xl font-semibold text-white">Recent Projects</h2>
          <Link href="/dashboard/projects" className="text-xs sm:text-sm font-medium text-text-secondary hover:text-white transition-colors">
            View All
          </Link>
        </div>
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recentProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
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
                  <span className="rounded-full bg-white/20 px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium text-white backdrop-blur-md">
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
                  <button className="text-text-muted hover:text-white transition-colors">
                    <MoreVertical className="h-4 w-4 sm:h-5 sm:w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
