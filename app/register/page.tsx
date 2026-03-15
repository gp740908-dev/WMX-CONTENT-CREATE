'use client';

import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Github } from 'lucide-react';
import Link from 'next/link';

export default function Register() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Panel - Form */}
      <div className="flex w-full flex-col justify-center px-6 py-24 sm:px-16 lg:w-1/2 lg:px-24 xl:px-32">
        <Link href="/" className="absolute left-6 top-6 flex items-center gap-2 lg:left-16 lg:top-12">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-violet to-accent-blue">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-white">WMX</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto w-full max-w-sm"
        >
          <h1 className="font-display text-3xl font-bold tracking-tight text-white">
            Create an account
          </h1>
          <p className="mt-2 text-text-secondary">
            Start generating premium content in seconds.
          </p>

          <div className="mt-8 space-y-6">
            <button className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5">
              <Github className="h-5 w-5" />
              Sign up with GitHub
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-background px-2 text-text-muted">Or sign up with email</span>
              </div>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="mb-2 block text-sm font-medium text-white">Full Name</label>
                <input
                  type="text"
                  placeholder="Jane Doe"
                  className="w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-white placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-white">Email Address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-white placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-white">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-white placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                />
                <p className="mt-2 text-xs text-text-muted">Must be at least 8 characters long.</p>
              </div>

              <Link
                href="/dashboard"
                className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue py-3 text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.02] hover:shadow-accent-violet/25"
              >
                Create Account
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </form>

            <p className="text-center text-sm text-text-secondary">
              Already have an account?{' '}
              <Link href="/login" className="font-medium text-white hover:text-accent-cyan transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Right Panel - Image/Features */}
      <div className="hidden lg:block lg:w-1/2 relative bg-surface-elevated overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/20 to-accent-cyan/20 mix-blend-overlay" />
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/register/1000/1000?blur=4')] bg-cover bg-center opacity-30" />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center p-16">
          <div className="max-w-md space-y-8 rounded-3xl border border-white/10 bg-background/50 p-8 backdrop-blur-xl">
            <h2 className="font-display text-2xl font-bold text-white">Join 10,000+ Creators</h2>
            <ul className="space-y-4">
              {[
                'Generate scripts & hooks in seconds',
                'Create stunning AI visuals per scene',
                'Add natural voice-overs instantly',
                'Export complete packages ready to post'
              ].map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-text-primary">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-cyan/20 text-accent-cyan">
                    <Sparkles className="h-3 w-3" />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
