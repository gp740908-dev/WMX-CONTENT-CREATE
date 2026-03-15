'use client';

import { Bell, Search, Zap, Menu } from 'lucide-react';
import Link from 'next/link';

export function Topbar({ onOpenSidebar }: { onOpenSidebar: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/5 bg-background/80 px-4 sm:px-8 backdrop-blur-xl">
      <div className="flex flex-1 items-center gap-4">
        <button onClick={onOpenSidebar} className="lg:hidden text-text-secondary hover:text-white">
          <Menu className="h-6 w-6" />
        </button>
        <div className="relative w-full max-w-md hidden sm:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search projects, templates, assets..."
            className="h-10 w-full rounded-full border border-white/10 bg-surface px-10 text-sm text-white placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
          />
        </div>
        <button className="sm:hidden text-text-secondary hover:text-white">
          <Search className="h-5 w-5" />
        </button>
      </div>

      <div className="flex items-center gap-3 sm:gap-6">
        {/* Credits Badge */}
        <div className="flex items-center gap-2 rounded-full border border-accent-violet/30 bg-accent-violet/10 px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium text-accent-violet">
          <Zap className="h-3 w-3 sm:h-4 sm:w-4" />
          <span className="hidden sm:inline">145 Credits</span>
          <span className="sm:hidden">145</span>
        </div>

        <button className="relative text-text-secondary transition-colors hover:text-white">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent-cyan text-[10px] font-bold text-background">
            3
          </span>
        </button>

        <div className="hidden sm:block h-8 w-[1px] bg-white/10" />

        {/* Profile Dropdown Placeholder */}
        <button className="flex items-center gap-3">
          <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent-blue to-accent-cyan text-xs sm:text-sm font-bold text-white shadow-inner">
            JD
          </div>
          <div className="hidden text-left md:block">
            <p className="text-sm font-medium text-white">John Doe</p>
            <p className="text-xs text-text-muted">Pro Plan</p>
          </div>
        </button>

        <Link
          href="/dashboard/new"
          className="hidden h-10 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-background transition-transform hover:scale-105 lg:flex"
        >
          New Project
        </Link>
      </div>
    </header>
  );
}
