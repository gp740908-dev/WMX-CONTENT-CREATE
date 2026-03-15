'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How do AI credits work?',
    answer: 'Credits are the currency used to generate content on WMX. Different actions cost different amounts of credits. For example, generating a script costs 1 credit, while generating a 4K image costs 5 credits. Your credits reset at the beginning of each billing cycle.',
  },
  {
    question: 'Can I change my plan later?',
    answer: 'Yes, you can upgrade or downgrade your plan at any time from your billing dashboard. If you upgrade, the new pricing will be prorated for the remainder of your billing cycle.',
  },
  {
    question: 'What happens if I run out of credits?',
    answer: 'If you run out of credits before your billing cycle ends, you can purchase additional credit packs on-demand, or upgrade to a higher tier plan for a larger monthly allowance.',
  },
  {
    question: 'Do unused credits roll over?',
    answer: 'No, unused credits do not roll over to the next month. We recommend choosing a plan that closely matches your monthly content production needs.',
  },
  {
    question: 'Is there a long-term contract?',
    answer: 'No, all our plans are month-to-month unless you choose the annual billing option (which saves you 20%). You can cancel your subscription at any time.',
  },
  {
    question: 'Can I use the generated content commercially?',
    answer: 'Yes, all content generated on paid plans (Starter, Pro, Agency) comes with full commercial usage rights. Content generated on the Free Trial includes a watermark and is for non-commercial evaluation only.',
  },
];

export function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="px-6 py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-3xl">
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-text-secondary"
          >
            Everything you need to know about billing and credits.
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="overflow-hidden rounded-2xl border border-white/5 bg-surface transition-colors hover:bg-surface-elevated"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between px-6 py-6 text-left"
                >
                  <span className="font-display text-lg font-medium text-text-primary">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-text-muted transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-text-secondary">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
