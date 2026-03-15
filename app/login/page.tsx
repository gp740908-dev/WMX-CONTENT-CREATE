'use client';

import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Github } from 'lucide-react';
import Link from 'next/link';

export default function Login() {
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
            Welcome back
          </h1>
          <p className="mt-2 text-text-secondary">
            Sign in to your account to continue creating.
          </p>

          <div className="mt-8 space-y-6">
            <button className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-white/5">
              <Github className="h-5 w-5" />
              Continue with GitHub
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-background px-2 text-text-muted">Or continue with email</span>
              </div>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="mb-2 block text-sm font-medium text-white">Email Address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-white placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="block text-sm font-medium text-white">Password</label>
                  <Link href="#" className="text-xs font-medium text-accent-cyan hover:text-white transition-colors">
                    Forgot password?
                  </Link>
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-white placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                />
              </div>

              <Link
                href="/dashboard"
                className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-bold text-background transition-transform hover:scale-[1.02]"
              >
                Sign In
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </form>

            <p className="text-center text-sm text-text-secondary">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="font-medium text-white hover:text-accent-cyan transition-colors">
                Sign up
              </Link>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Right Panel - Image/Testimonial */}
      <div className="hidden lg:block lg:w-1/2 relative bg-surface-elevated overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-violet/20 to-accent-blue/20 mix-blend-overlay" />
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/login/1000/1000?blur=4')] bg-cover bg-center opacity-30" />
        
        <div className="absolute inset-0 flex items-center justify-center p-16">
          <div className="max-w-md space-y-8 rounded-3xl border border-white/10 bg-background/50 p-8 backdrop-blur-xl">
            <div className="flex gap-1 text-accent-cyan">
              {[1, 2, 3, 4, 5].map((star) => (
                <Sparkles key={star} className="h-5 w-5 fill-current" />
              ))}
            </div>
            <p className="font-display text-2xl leading-relaxed text-white">
              &quot;WMX has completely transformed our agency&apos;s workflow. What used to take days now takes minutes. The quality of the AI outputs is unmatched.&quot;
            </p>
            <div>
              <p className="font-semibold text-white">Sarah Jenkins</p>
              <p className="text-sm text-text-secondary">Creative Director, Studio North</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
