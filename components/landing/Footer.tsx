'use client';

import Link from 'next/link';
import { Sparkles, Twitter, Github, Linkedin, ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-8">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-2 space-y-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white">
                <Sparkles className="h-5 w-5 text-black" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-white">WMX</span>
            </Link>
            <p className="text-sm text-text-secondary max-w-sm leading-relaxed">
              The high-end AI workspace for creators and brands. Generate scripts, visuals, and social assets in one seamless workflow.
            </p>
            
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-text-primary">Subscribe to our newsletter</h4>
              <div className="flex max-w-sm items-center gap-2 rounded-xl border border-white/10 bg-surface p-1 focus-within:border-white/20 focus-within:bg-surface-elevated transition-colors">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full bg-transparent px-3 py-2 text-sm text-text-primary placeholder-text-muted outline-none"
                />
                <button className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-black transition-transform hover:scale-105">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-3">
            {[
              { 
                title: 'Product', 
                links: [
                  { label: 'Features', href: '#features' },
                  { label: 'Workflow', href: '#workflow' },
                  { label: 'Pricing', href: '#pricing' },
                  { label: 'Templates', href: '/templates' }
                ] 
              },
              { 
                title: 'Resources', 
                links: [
                  { label: 'Blog', href: '/blog' },
                  { label: 'Help Center', href: '/help' },
                  { label: 'API Docs', href: '/docs' },
                  { label: 'Community', href: '/community' }
                ] 
              },
              { 
                title: 'Company', 
                links: [
                  { label: 'About Us', href: '/about' },
                  { label: 'Careers', href: '/careers' },
                  { label: 'Privacy Policy', href: '/privacy' },
                  { label: 'Terms of Service', href: '/terms' }
                ] 
              },
            ].map((section) => (
              <div key={section.title}>
                <h3 className="mb-5 text-sm font-semibold text-text-primary">{section.title}</h3>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link 
                        href={link.href} 
                        className="text-sm text-text-secondary transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} WMX. All rights reserved.
          </p>
          
          <div className="flex items-center gap-4">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-text-muted hover:text-white transition-colors">
              <span className="sr-only">Twitter</span>
              <Twitter className="h-5 w-5" />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-text-muted hover:text-white transition-colors">
              <span className="sr-only">GitHub</span>
              <Github className="h-5 w-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-text-muted hover:text-white transition-colors">
              <span className="sr-only">LinkedIn</span>
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
