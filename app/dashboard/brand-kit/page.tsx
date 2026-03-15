'use client';

import { motion } from 'motion/react';
import { Plus, Palette, Type, Image as ImageIcon, MoreVertical, CheckCircle2 } from 'lucide-react';

const brandKits = [
  {
    id: 1,
    name: 'WMX Studio',
    primaryColor: '#7C3AED',
    secondaryColor: '#2563EB',
    fontHeading: 'Space Grotesk',
    fontBody: 'Inter',
    isDefault: true,
  },
  {
    id: 2,
    name: 'Client: TechCorp',
    primaryColor: '#0F172A',
    secondaryColor: '#38BDF8',
    fontHeading: 'Outfit',
    fontBody: 'Roboto',
    isDefault: false,
  },
  {
    id: 3,
    name: 'Personal Brand',
    primaryColor: '#EC4899',
    secondaryColor: '#F43F5E',
    fontHeading: 'Playfair Display',
    fontBody: 'Lora',
    isDefault: false,
  },
];

export default function BrandKit() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">Brand Kits</h1>
          <p className="mt-1 text-sm sm:text-base text-text-secondary">Manage your brand identities for consistent content.</p>
        </div>
        <button className="flex h-10 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-background transition-transform hover:scale-105">
          <Plus className="h-4 w-4" />
          New Brand Kit
        </button>
      </div>

      <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {brandKits.map((kit, index) => (
          <motion.div
            key={kit.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-2xl border border-white/5 bg-surface-elevated p-5 sm:p-6 transition-all hover:border-white/10 hover:bg-surface-raised"
          >
            <div className="mb-5 sm:mb-6 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-surface border border-white/10">
                  <ImageIcon className="h-5 w-5 sm:h-6 sm:w-6 text-text-muted" />
                </div>
                <div>
                  <h3 className="font-display text-base sm:text-lg font-semibold text-white">{kit.name}</h3>
                  {kit.isDefault && (
                    <span className="flex items-center gap-1 text-[10px] sm:text-xs font-medium text-success">
                      <CheckCircle2 className="h-3 w-3" />
                      Default
                    </span>
                  )}
                </div>
              </div>
              <button className="text-text-muted hover:text-white transition-colors">
                <MoreVertical className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs sm:text-sm text-text-secondary">
                  <Palette className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  Brand Colors
                </div>
                <div className="flex gap-2">
                  <div className="h-6 w-6 sm:h-8 sm:w-8 rounded-full shadow-inner" style={{ backgroundColor: kit.primaryColor }} />
                  <div className="h-6 w-6 sm:h-8 sm:w-8 rounded-full shadow-inner" style={{ backgroundColor: kit.secondaryColor }} />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-xs sm:text-sm text-text-secondary">
                  <Type className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  Typography
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs sm:text-sm font-medium text-white">{kit.fontHeading} <span className="text-[10px] sm:text-xs text-text-muted font-normal">(Heading)</span></span>
                  <span className="text-xs sm:text-sm text-text-secondary">{kit.fontBody} <span className="text-[10px] sm:text-xs text-text-muted">(Body)</span></span>
                </div>
              </div>
            </div>

            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-2 sm:gap-3">
              <button className="flex-1 rounded-lg bg-white/10 py-2 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-white/20">
                Edit Kit
              </button>
              {!kit.isDefault && (
                <button className="flex-1 rounded-lg border border-white/10 bg-transparent py-2 text-xs sm:text-sm font-medium text-text-secondary transition-colors hover:bg-white/5 hover:text-white">
                  Set Default
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
