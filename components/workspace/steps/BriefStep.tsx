'use client';

import { motion } from 'motion/react';
import { Card } from '@/components/ui/Card';
import { FileText, ShoppingBag, Sparkles } from 'lucide-react';

interface BriefStepProps {
  mode: 'general' | 'affiliate';
  data: any; // Replace with proper type later
}

export function BriefStep({ mode, data }: BriefStepProps) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-text-primary">Project Brief</h2>
          <p className="text-sm text-text-secondary mt-1">Review your initial project parameters.</p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-surface-elevated px-4 py-2 text-sm font-medium text-text-primary border border-white/5">
          {mode === 'affiliate' ? (
            <ShoppingBag className="h-4 w-4 text-accent-cyan" />
          ) : (
            <Sparkles className="h-4 w-4 text-accent-violet" />
          )}
          <span className="capitalize">{mode} Mode</span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6 space-y-6">
          <h3 className="font-display text-lg font-semibold text-text-primary flex items-center gap-2">
            <FileText className="h-5 w-5 text-text-muted" />
            Core Details
          </h3>
          
          <div className="space-y-4">
            <div>
              <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-1">Project Title</p>
              <p className="text-sm text-text-primary font-medium">{data?.title || 'Untitled Project'}</p>
            </div>
            
            {mode === 'general' ? (
              <>
                <div>
                  <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-1">Main Idea</p>
                  <p className="text-sm text-text-secondary leading-relaxed">{data?.idea || 'No idea provided.'}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-1">Audience</p>
                    <p className="text-sm text-text-primary">{data?.audience || 'General'}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-1">Goal</p>
                    <p className="text-sm text-text-primary">{data?.goal || 'Engagement'}</p>
                  </div>
                </div>
                {data?.youtubeLink && (
                  <div>
                    <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-1">Reference Link</p>
                    <a href={data.youtubeLink} target="_blank" rel="noreferrer" className="text-sm text-accent-violet hover:underline truncate block">
                      {data.youtubeLink}
                    </a>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-1">Product Name</p>
                    <p className="text-sm text-text-primary">{data?.productName || 'Unnamed Product'}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-1">Category</p>
                    <p className="text-sm text-text-primary">{data?.category || 'Uncategorized'}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-1">Benefits & Pain Points</p>
                  <p className="text-sm text-text-secondary leading-relaxed">{data?.benefits || 'No benefits provided.'}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-1">Selling Angle</p>
                    <p className="text-sm text-text-primary">{data?.sellingAngle || 'Direct'}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-1">CTA</p>
                    <p className="text-sm text-text-primary">{data?.cta || 'Buy Now'}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-6 space-y-6">
            <h3 className="font-display text-lg font-semibold text-text-primary">Parameters</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-sm text-text-muted">Visual Style</span>
                <span className="text-sm font-medium text-text-primary">{data?.visualStyle || 'Live Action'}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-sm text-text-muted">Platform</span>
                <span className="text-sm font-medium text-text-primary">{data?.platform || 'Instagram Reels'}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-sm text-text-muted">Tone</span>
                <span className="text-sm font-medium text-text-primary">{data?.tone || 'Professional'}</span>
              </div>
              <div className="flex items-center justify-between pb-1">
                <span className="text-sm text-text-muted">Duration</span>
                <span className="text-sm font-medium text-text-primary">{data?.duration || '30-60 seconds'}</span>
              </div>
            </div>
          </Card>

          {mode === 'affiliate' && (
            <Card className="p-6 space-y-4">
              <h3 className="font-display text-lg font-semibold text-text-primary flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-text-muted" />
                Uploaded Assets
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {/* Placeholder for uploaded assets */}
                {[1, 2, 3].map((i) => (
                  <div key={i} className="aspect-square rounded-xl bg-surface-elevated border border-white/5 flex items-center justify-center">
                    <span className="text-xs text-text-muted">Asset {i}</span>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
