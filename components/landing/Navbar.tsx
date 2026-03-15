'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { Sparkles, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white">
            <Sparkles className="h-5 w-5 text-black" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-white">WMX</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {['Features', 'Workflow', 'Pricing', 'FAQ'].map((item) => (
            <Link key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-white/70 hover:text-white transition-colors">
              {item}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link href="/register" className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition-transform hover:scale-105">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
