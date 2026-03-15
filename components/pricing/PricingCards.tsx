'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

const plans = [
  {
    name: 'Free Trial',
    description: 'Experience the power of WMX.',
    monthlyPrice: '$0',
    yearlyPrice: '$0',
    credits: '10 AI Credits',
    features: [
      'Generate Scripts & Hooks',
      'Basic TTS Voices',
      '720p Image Generation',
      'Standard Export',
    ],
    cta: 'Start Free',
    variant: 'outline' as const,
    popular: false,
  },
  {
    name: 'Starter',
    description: 'For solo creators and freelancers.',
    monthlyPrice: '$29',
    yearlyPrice: '$24',
    credits: '100 AI Credits / mo',
    features: [
      'Everything in Free',
      '1080p Image Generation',
      'Premium TTS Voices',
      'SEO & Hashtag Generation',
      'Email Support',
    ],
    cta: 'Get Starter',
    variant: 'secondary' as const,
    popular: false,
  },
  {
    name: 'Pro',
    description: 'For professional content teams.',
    monthlyPrice: '$79',
    yearlyPrice: '$64',
    credits: '500 AI Credits / mo',
    features: [
      'Everything in Starter',
      '4K Image Generation',
      'Custom Brand Kits',
      'Priority Support',
      'Advanced Prompt Editing',
      'Watermark Removal',
    ],
    cta: 'Get Pro',
    variant: 'primary' as const,
    popular: true,
  },
  {
    name: 'Agency',
    description: 'For large brands and high volume.',
    monthlyPrice: '$199',
    yearlyPrice: '$159',
    credits: '2000 AI Credits / mo',
    features: [
      'Everything in Pro',
      'Unlimited Workspaces',
      'Custom AI Models',
      'API Access',
      'Dedicated Account Manager',
      'SLA & Uptime Guarantee',
    ],
    cta: 'Contact Sales',
    variant: 'outline' as const,
    popular: false,
  },
];

export function PricingCards() {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <section className="relative px-6 py-24 lg:py-32">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent-violet/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl">
        <div className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mb-6 flex max-w-fit items-center gap-2 rounded-full border border-white/5 bg-surface px-4 py-1.5 text-sm font-medium text-text-secondary backdrop-blur-md"
          >
            <Sparkles className="h-4 w-4 text-accent-violet" />
            <span>Simple, Transparent Pricing</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8 font-display text-4xl font-bold tracking-tight text-text-primary sm:text-6xl"
          >
            Scale Your Content Production
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto max-w-2xl text-lg text-text-secondary"
          >
            Choose the perfect plan for your creative workflow. Upgrade, downgrade, or cancel anytime.
          </motion.p>

          {/* Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 flex items-center justify-center gap-4"
          >
            <span className={cn("text-sm font-medium", !isYearly ? "text-text-primary" : "text-text-secondary")}>Monthly</span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="relative flex h-8 w-14 items-center rounded-full bg-surface-elevated border border-white/10 p-1 transition-colors hover:border-white/20"
            >
              <motion.div
                className="h-6 w-6 rounded-full bg-text-primary"
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                animate={{ x: isYearly ? 24 : 0 }}
              />
            </button>
            <span className={cn("text-sm font-medium flex items-center gap-2", isYearly ? "text-text-primary" : "text-text-secondary")}>
              Yearly
              <span className="rounded-full bg-accent-violet/10 px-2 py-0.5 text-xs text-accent-violet">Save 20%</span>
            </span>
          </motion.div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex"
            >
              <Card 
                className={cn(
                  "flex w-full flex-col relative overflow-hidden",
                  plan.popular ? "border-accent-violet/30 bg-surface-elevated" : "bg-surface"
                )}
              >
                {plan.popular && (
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent-violet via-accent-blue to-accent-cyan" />
                )}
                
                <div className="mb-8">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-semibold text-text-primary">{plan.name}</h3>
                    {plan.popular && (
                      <span className="rounded-full bg-accent-violet/10 px-3 py-1 text-xs font-medium text-accent-violet">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-text-secondary h-10">{plan.description}</p>
                  <div className="mt-6 flex items-baseline text-4xl font-bold text-text-primary">
                    {isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                    {plan.monthlyPrice !== '$0' && plan.monthlyPrice !== 'Custom' && (
                      <span className="ml-1 text-sm font-medium text-text-muted">/mo</span>
                    )}
                  </div>
                  <div className="mt-2 text-sm font-medium text-accent-cyan">
                    {plan.credits}
                  </div>
                </div>

                <div className="mb-8 flex-1">
                  <ul className="space-y-4">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button 
                  variant={plan.variant} 
                  className={cn("w-full", plan.popular && "premium-gradient-bg border-none text-white hover:opacity-90")}
                >
                  {plan.cta}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
