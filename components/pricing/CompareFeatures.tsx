'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Check, Minus } from 'lucide-react';
import { Card } from '@/components/ui/Card';

const features = [
  {
    category: 'Content Generation',
    items: [
      { name: 'AI Scripts & Hooks', free: true, starter: true, pro: true, agency: true },
      { name: 'Storytelling Frameworks', free: true, starter: true, pro: true, agency: true },
      { name: 'SEO & Hashtags', free: false, starter: true, pro: true, agency: true },
      { name: 'Custom Brand Voice', free: false, starter: false, pro: true, agency: true },
    ],
  },
  {
    category: 'Visual & Audio',
    items: [
      { name: 'Image Generation', free: '720p', starter: '1080p', pro: '4K', agency: '4K+' },
      { name: 'TTS Voices', free: 'Basic', starter: 'Premium', pro: 'Ultra-Realistic', agency: 'Custom Clones' },
      { name: 'Watermark Removal', free: false, starter: false, pro: true, agency: true },
      { name: 'Video Export', free: '720p', starter: '1080p', pro: '4K', agency: '8K' },
    ],
  },
  {
    category: 'Workspace & Support',
    items: [
      { name: 'Projects', free: '3', starter: 'Unlimited', pro: 'Unlimited', agency: 'Unlimited' },
      { name: 'Team Members', free: '1', starter: '1', pro: '5', agency: 'Unlimited' },
      { name: 'Support', free: 'Community', starter: 'Email', pro: 'Priority', agency: 'Dedicated' },
      { name: 'API Access', free: false, starter: false, pro: false, agency: true },
    ],
  },
];

export function CompareFeatures() {
  return (
    <section className="px-6 py-24 lg:py-32 bg-surface">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl"
          >
            Compare Plans
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-text-secondary"
          >
            Detailed feature breakdown to help you choose the right tier.
          </motion.p>
        </div>

        <Card className="overflow-hidden p-0 border-white/5 bg-background">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-elevated/50">
                <tr>
                  <th className="p-6 font-display text-base font-semibold text-text-primary">Features</th>
                  <th className="p-6 text-center font-display text-base font-semibold text-text-primary">Free Trial</th>
                  <th className="p-6 text-center font-display text-base font-semibold text-text-primary">Starter</th>
                  <th className="p-6 text-center font-display text-base font-semibold text-accent-cyan">Pro</th>
                  <th className="p-6 text-center font-display text-base font-semibold text-text-primary">Agency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {features.map((category, catIndex) => (
                  <React.Fragment key={catIndex}>
                    <tr className="bg-surface/30">
                      <td colSpan={5} className="px-6 py-4 font-display text-sm font-semibold tracking-wider text-text-muted uppercase">
                        {category.category}
                      </td>
                    </tr>
                    {category.items.map((item, itemIndex) => (
                      <tr key={itemIndex} className="transition-colors hover:bg-surface-elevated/20">
                        <td className="p-6 text-text-secondary">{item.name}</td>
                        <td className="p-6 text-center text-text-primary">
                          {typeof item.free === 'boolean' ? (
                            item.free ? <Check className="mx-auto h-5 w-5 text-text-primary" /> : <Minus className="mx-auto h-5 w-5 text-text-muted" />
                          ) : (
                            item.free
                          )}
                        </td>
                        <td className="p-6 text-center text-text-primary">
                          {typeof item.starter === 'boolean' ? (
                            item.starter ? <Check className="mx-auto h-5 w-5 text-text-primary" /> : <Minus className="mx-auto h-5 w-5 text-text-muted" />
                          ) : (
                            item.starter
                          )}
                        </td>
                        <td className="p-6 text-center text-accent-cyan font-medium">
                          {typeof item.pro === 'boolean' ? (
                            item.pro ? <Check className="mx-auto h-5 w-5 text-accent-cyan" /> : <Minus className="mx-auto h-5 w-5 text-text-muted" />
                          ) : (
                            item.pro
                          )}
                        </td>
                        <td className="p-6 text-center text-text-primary">
                          {typeof item.agency === 'boolean' ? (
                            item.agency ? <Check className="mx-auto h-5 w-5 text-text-primary" /> : <Minus className="mx-auto h-5 w-5 text-text-muted" />
                          ) : (
                            item.agency
                          )}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </section>
  );
}
