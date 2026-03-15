'use client';

import { motion } from 'motion/react';
import { User, Lock, Bell, Settings2, Link as LinkIcon, Save } from 'lucide-react';

export default function Settings() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">Settings</h1>
        <p className="mt-1 text-sm sm:text-base text-text-secondary">Manage your account preferences and integrations.</p>
      </div>

      <div className="grid gap-6 sm:gap-8 lg:grid-cols-4">
        {/* Settings Navigation */}
        <div className="flex overflow-x-auto pb-2 sm:pb-0 sm:space-y-2 lg:col-span-1 lg:flex-col lg:overflow-visible hide-scrollbar">
          {[
            { id: 'profile', name: 'Profile', icon: User },
            { id: 'security', name: 'Security', icon: Lock },
            { id: 'notifications', name: 'Notifications', icon: Bell },
            { id: 'preferences', name: 'Preferences', icon: Settings2 },
            { id: 'integrations', name: 'Integrations', icon: LinkIcon },
          ].map((tab, index) => (
            <button
              key={tab.id}
              className={`flex shrink-0 items-center gap-2 sm:gap-3 rounded-xl px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-medium transition-all ${
                index === 0
                  ? 'bg-white/10 text-white'
                  : 'text-text-secondary hover:bg-white/5 hover:text-white'
              }`}
            >
              <tab.icon className={`h-4 w-4 sm:h-5 sm:w-5 ${index === 0 ? 'text-accent-cyan' : 'text-text-muted'}`} />
              {tab.name}
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-3 space-y-6 sm:space-y-8"
        >
          {/* Profile Settings */}
          <div className="rounded-2xl border border-white/5 bg-surface-elevated p-5 sm:p-8 shadow-xl">
            <h2 className="mb-5 sm:mb-6 font-display text-lg sm:text-xl font-semibold text-white">Profile Information</h2>
            
            <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <div className="flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-blue to-accent-cyan text-2xl sm:text-3xl font-bold text-white shadow-inner">
                JD
              </div>
              <div>
                <button className="rounded-lg bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-white/20">
                  Change Avatar
                </button>
                <p className="mt-2 text-[10px] sm:text-xs text-text-muted">JPG, GIF or PNG. Max size of 800K</p>
              </div>
            </div>

            <form className="space-y-5 sm:space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid gap-5 sm:gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-medium text-white">First Name</label>
                  <input
                    type="text"
                    defaultValue="John"
                    className="w-full rounded-xl border border-white/10 bg-surface px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                  />
                </div>
                <div>
                  <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-medium text-white">Last Name</label>
                  <input
                    type="text"
                    defaultValue="Doe"
                    className="w-full rounded-xl border border-white/10 bg-surface px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-medium text-white">Email Address</label>
                <input
                  type="email"
                  defaultValue="john.doe@example.com"
                  className="w-full rounded-xl border border-white/10 bg-surface px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                />
              </div>

              <div>
                <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-medium text-white">Company (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g., Acme Corp"
                  className="w-full rounded-xl border border-white/10 bg-surface px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                />
              </div>

              <div className="flex justify-end pt-2 sm:pt-4">
                <button className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent-violet to-accent-blue px-6 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.02] hover:shadow-accent-violet/25">
                  <Save className="h-4 w-4" />
                  Save Changes
                </button>
              </div>
            </form>
          </div>

          {/* Delete Account */}
          <div className="rounded-2xl border border-danger/30 bg-surface-elevated p-5 sm:p-8 shadow-xl">
            <h2 className="mb-2 font-display text-lg sm:text-xl font-semibold text-danger">Danger Zone</h2>
            <p className="mb-5 sm:mb-6 text-xs sm:text-sm text-text-secondary">
              Permanently delete your account and all of your content. This action cannot be undone.
            </p>
            <button className="w-full sm:w-auto rounded-xl border border-danger/50 bg-danger/10 px-6 py-3 text-sm font-medium text-danger transition-colors hover:bg-danger/20">
              Delete Account
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
