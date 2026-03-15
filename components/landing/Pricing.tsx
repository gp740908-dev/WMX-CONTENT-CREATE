'use client';

import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: 'Creator',
    price: '$29',
    description: 'Perfect for solo creators and freelancers.',
    features: [
      '50 AI Credits per month',
      'Generate Scripts & Hooks',
      'Standard TTS Voices',
      '720p Image Generation',
      'Basic SEO & Hashtags',
      'Email Support',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$79',
    description: 'For agencies and professional content teams.',
    features: [
      '200 AI Credits per month',
      'Everything in Creator',
      'Premium TTS Voices',
      '4K Image Generation',
      'Custom Brand Kits',
      'Priority Support',
    ],
    cta: 'Get Pro',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large brands and high-volume production.',
    features: [
      'Unlimited AI Credits',
      'Everything in Pro',
      'Custom AI Models',
      'API Access',
      'Dedicated Account Manager',
      'SLA & Uptime Guarantee',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-black">
      <div className="container mx-auto px-6">
        <div className="mb-20 text-center">
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Simple, Transparent Pricing
            <br />
            <span className="text-white/50">Scale Your Content Production</span>
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col rounded-3xl border ${
                plan.popular ? 'border-indigo-500 bg-white/5' : 'border-white/10 bg-white/5'
              } p-8`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-indigo-500 px-4 py-1 text-xs font-semibold text-white">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="font-display text-2xl font-bold text-white">{plan.name}</h3>
                <div className="mt-4 flex items-baseline text-5xl font-extrabold tracking-tight text-white">
                  {plan.price}
                  {plan.price !== 'Custom' && <span className="ml-1 text-xl font-medium text-white/50">/mo</span>}
                </div>
                <p className="mt-4 text-sm text-white/60">{plan.description}</p>
              </div>

              <ul className="mb-8 flex-1 space-y-4">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3 text-sm text-white/80">
                    <Check className="h-5 w-5 text-indigo-500 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/register"
                className={`flex h-12 items-center justify-center rounded-full text-sm font-semibold transition-all ${
                  plan.popular
                    ? 'bg-white text-black hover:scale-105'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
