'use client';

import { motion } from 'motion/react';
import { CreditCard, Zap, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Billing() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">Billing & Usage</h1>
        <p className="mt-1 text-sm sm:text-base text-text-secondary">Manage your subscription and AI credits.</p>
      </div>

      <div className="grid gap-6 sm:gap-8 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="col-span-1 lg:col-span-2 space-y-6 sm:space-y-8"
        >
          {/* Current Plan */}
          <div className="rounded-2xl border border-white/5 bg-surface-elevated p-5 sm:p-6 shadow-xl">
            <div className="mb-5 sm:mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-0">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-semibold text-white">Current Plan</h2>
                <p className="text-xs sm:text-sm text-text-secondary">You are currently on the Pro plan.</p>
              </div>
              <span className="inline-flex w-max rounded-full bg-accent-violet/20 px-3 py-1 text-xs sm:text-sm font-bold text-accent-violet">
                Pro Plan
              </span>
            </div>

            <div className="mb-6 sm:mb-8 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">$79</span>
              <span className="text-sm sm:text-base text-text-secondary">/month</span>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-white">
                <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-success shrink-0" />
                200 AI Credits per month
              </div>
              <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-white">
                <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-success shrink-0" />
                Premium TTS Voices & 4K Images
              </div>
              <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-white">
                <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-success shrink-0" />
                Custom Brand Kits
              </div>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button className="w-full sm:w-auto rounded-xl bg-white px-6 py-2.5 text-sm font-semibold text-background transition-transform hover:scale-105">
                Upgrade Plan
              </button>
              <button className="w-full sm:w-auto rounded-xl border border-white/10 bg-transparent px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/5">
                Cancel Subscription
              </button>
            </div>
          </div>

          {/* Payment Method */}
          <div className="rounded-2xl border border-white/5 bg-surface-elevated p-5 sm:p-6 shadow-xl">
            <div className="mb-5 sm:mb-6 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-semibold text-white">Payment Method</h2>
                <p className="text-xs sm:text-sm text-text-secondary">Manage your billing details.</p>
              </div>
              <button className="text-xs sm:text-sm font-medium text-accent-cyan hover:text-white transition-colors">
                Update
              </button>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 rounded-xl border border-white/10 bg-surface p-3 sm:p-4">
              <div className="flex h-10 w-14 sm:h-12 sm:w-16 shrink-0 items-center justify-center rounded bg-white/10">
                <CreditCard className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-medium text-white">Visa ending in 4242</p>
                <p className="text-xs sm:text-sm text-text-secondary">Expires 12/2028</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6 sm:space-y-8"
        >
          {/* Credit Usage */}
          <div className="rounded-2xl border border-accent-violet/30 bg-surface-elevated p-5 sm:p-6 shadow-2xl">
            <div className="mb-5 sm:mb-6 flex items-center gap-3">
              <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-violet to-accent-blue">
                <Zap className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
              </div>
              <h3 className="font-display text-base sm:text-lg font-semibold text-white">Credit Usage</h3>
            </div>

            <div className="mb-2 flex items-end justify-between">
              <span className="text-2xl sm:text-3xl font-bold text-white">145</span>
              <span className="text-xs sm:text-sm text-text-secondary">/ 200 credits</span>
            </div>

            <div className="h-1.5 sm:h-2 w-full overflow-hidden rounded-full bg-surface">
              <div className="h-full w-[72.5%] bg-gradient-to-r from-accent-violet to-accent-blue rounded-full" />
            </div>

            <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-text-secondary">
              Credits reset on April 12, 2026.
            </p>

            <button className="group mt-6 sm:mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 py-2.5 sm:py-3 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-white/20">
              Buy More Credits
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Billing History */}
          <div className="rounded-2xl border border-white/5 bg-surface-elevated p-5 sm:p-6 shadow-xl">
            <h3 className="mb-5 sm:mb-6 font-display text-base sm:text-lg font-semibold text-white">Recent Invoices</h3>
            <div className="space-y-3 sm:space-y-4">
              {[
                { date: 'Mar 12, 2026', amount: '$79.00', status: 'Paid' },
                { date: 'Feb 12, 2026', amount: '$79.00', status: 'Paid' },
                { date: 'Jan 12, 2026', amount: '$79.00', status: 'Paid' },
              ].map((invoice, idx) => (
                <div key={idx} className="flex items-center justify-between border-b border-white/5 pb-3 sm:pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-white">{invoice.date}</p>
                    <p className="text-[10px] sm:text-xs text-text-muted">Pro Plan</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs sm:text-sm font-medium text-white">{invoice.amount}</p>
                    <p className="text-[10px] sm:text-xs text-success">{invoice.status}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-5 sm:mt-6 w-full text-center text-xs sm:text-sm font-medium text-accent-cyan hover:text-white transition-colors">
              View All History
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
