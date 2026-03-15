'use client';

import { motion } from 'motion/react';
import { ArrowRight, Sparkles, CheckCircle2, ShoppingBag, Wand2, RefreshCw, Youtube } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { ProjectModeSelector } from '@/components/new-project/ProjectModeSelector';
import { UploadDropzone } from '@/components/shared/UploadDropzone';
import { cn } from '@/lib/utils';

const platforms = ['Instagram Reels', 'TikTok', 'YouTube Shorts', 'Instagram Carousel', 'YouTube Video', 'LinkedIn Post'];
const tones = ['Professional', 'Casual', 'Humorous', 'Educational', 'Inspirational', 'Controversial'];
const affiliateTones = ['Review', 'Warm Sales', 'Persuasive', 'Testimonial', 'Urgent Promo', 'UGC Style'];
const durations = ['< 15 seconds', '15-30 seconds', '30-60 seconds', '1-3 minutes', '> 3 minutes'];
const visualStyles = ['Live Action', '2D Animation', '3D Animation', 'Motion Graphics', 'Faceless/Stock', 'Whiteboard', 'UGC'];

export default function NewProject() {
  const [selectedMode, setSelectedMode] = useState<'general' | 'affiliate' | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState(platforms[0]);
  const [selectedTone, setSelectedTone] = useState(tones[0]);
  const [selectedDuration, setSelectedDuration] = useState(durations[2]);
  const [selectedVisualStyle, setSelectedVisualStyle] = useState(visualStyles[0]);

  // General Content States
  const [projectTitle, setProjectTitle] = useState('');
  const [niche, setNiche] = useState('');
  const [mainIdea, setMainIdea] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [contentGoal, setContentGoal] = useState('');
  const [youtubeLink, setYoutubeLink] = useState('');
  const [isGeneratingIdea, setIsGeneratingIdea] = useState(false);

  const trendingNiches2026 = [
    "Wholesome emotional animated mini stories",
    "AI Automation Agency (AAA)",
    "Micro-SaaS for Creators",
    "Faceless YouTube Automation",
    "Sustainable Tech Reviews",
    "Remote Work Setup & Ergonomics"
  ];

  const handleGenerateIdea = async () => {
    if (!niche) return;
    setIsGeneratingIdea(true);
    
    try {
      const response = await fetch('/api/generate-idea', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          niche,
          visualStyle: selectedVisualStyle,
          platform: selectedPlatform,
          tone: selectedTone
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate idea');
      }

      const data = await response.json();
      
      if (data.projectTitle) setProjectTitle(data.projectTitle);
      if (data.mainIdea) setMainIdea(data.mainIdea);
      if (data.targetAudience) setTargetAudience(data.targetAudience);
      if (data.contentGoal) setContentGoal(data.contentGoal);
    } catch (error) {
      console.error('Error:', error);
      // Fallback to mock if API fails
      setProjectTitle(`Ultimate Guide to ${niche}`);
      setMainIdea(`A comprehensive guide on how to start and scale a ${niche} business in 2026, focusing on low-cost entry and high ROI strategies.`);
      setTargetAudience(`Beginners and intermediate entrepreneurs interested in ${niche}.`);
      setContentGoal(`Educate viewers and drive them to sign up for a free newsletter or community.`);
    } finally {
      setIsGeneratingIdea(false);
    }
  };

  if (!selectedMode) {
    return (
      <div className="mx-auto max-w-5xl space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-text-primary mb-4">
            Choose Project Mode
          </h1>
          <p className="text-base text-text-secondary max-w-xl mx-auto">
            Select the type of content you want to create. Our AI will adapt its workflow and generation models based on your choice.
          </p>
        </motion.div>

        <ProjectModeSelector selectedMode={selectedMode} onSelect={setSelectedMode} />
      </div>
    );
  }

  const currentTones = selectedMode === 'affiliate' ? affiliateTones : tones;

  return (
    <div className="mx-auto max-w-5xl space-y-6 sm:space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <div className="flex items-center gap-3 mb-2">
            <button 
              onClick={() => setSelectedMode(null)}
              className="text-sm text-text-muted hover:text-text-primary transition-colors"
            >
              ← Back to Modes
            </button>
            <span className="text-text-muted">•</span>
            <span className="text-sm font-medium text-accent-cyan capitalize">{selectedMode} Content</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
            Project Brief
          </h1>
        </div>
      </motion.div>

      <div className="grid gap-6 sm:gap-8 lg:grid-cols-3">
        {/* Left Column - Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-6 sm:space-y-8 lg:col-span-2"
        >
          {/* Basic Info */}
          <div className="rounded-2xl border border-white/5 bg-surface p-4 sm:p-6 shadow-xl">
            <div className="space-y-4 sm:space-y-6">
              <div>
                <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-medium text-text-primary">Project Title</label>
                <input
                  type="text"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder={selectedMode === 'affiliate' ? "e.g., Serum Glow X Promo" : "e.g., Top 5 AI Tools for Designers"}
                  className="w-full rounded-xl border border-white/10 bg-background px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base text-text-primary placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                />
              </div>

              {selectedMode === 'general' ? (
                <>
                  <div className="space-y-4 rounded-xl border border-accent-violet/20 bg-accent-violet/5 p-4 sm:p-5">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-semibold text-text-primary flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-accent-violet" />
                        AI Idea Generator (2026 Trends)
                      </label>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-text-secondary">Select Trending Niche or Type Your Own</label>
                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                          <input
                            type="text"
                            value={niche}
                            onChange={(e) => setNiche(e.target.value)}
                            list="trending-niches"
                            placeholder="e.g., Faceless YouTube Automation"
                            className="flex-1 rounded-xl border border-white/10 bg-background px-3 py-2 text-sm text-text-primary placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                          />
                          <datalist id="trending-niches">
                            {trendingNiches2026.map(n => <option key={n} value={n} />)}
                          </datalist>
                          <button
                            onClick={handleGenerateIdea}
                            disabled={!niche || isGeneratingIdea}
                            className="rounded-xl bg-accent-violet px-4 py-2 text-sm font-bold text-white transition-all hover:bg-accent-violet/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                          >
                            {isGeneratingIdea ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                            Generate Idea
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-1">
                        {trendingNiches2026.slice(0, 4).map(n => (
                          <button
                            key={n}
                            onClick={() => setNiche(n)}
                            className="rounded-full border border-white/10 bg-surface px-3 py-1 text-xs text-text-secondary hover:border-accent-violet/50 hover:text-text-primary transition-all"
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-medium text-text-primary">Main Content Idea</label>
                    <textarea
                      rows={4}
                      value={mainIdea}
                      onChange={(e) => setMainIdea(e.target.value)}
                      placeholder="Describe what your content is about in a few sentences..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-background px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base text-text-primary placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                    />
                  </div>
                  <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-medium text-text-primary">Target Audience</label>
                      <input
                        type="text"
                        value={targetAudience}
                        onChange={(e) => setTargetAudience(e.target.value)}
                        placeholder="e.g., Freelance Designers"
                        className="w-full rounded-xl border border-white/10 bg-background px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base text-text-primary placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-medium text-text-primary">Content Goal</label>
                      <input
                        type="text"
                        value={contentGoal}
                        onChange={(e) => setContentGoal(e.target.value)}
                        placeholder="e.g., Drive traffic to website"
                        className="w-full rounded-xl border border-white/10 bg-background px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base text-text-primary placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-medium text-text-primary">Product Name</label>
                      <input
                        type="text"
                        placeholder="e.g., Lumina Serum"
                        className="w-full rounded-xl border border-white/10 bg-background px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base text-text-primary placeholder-text-muted outline-none transition-all focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-medium text-text-primary">Category</label>
                      <input
                        type="text"
                        placeholder="e.g., Skincare"
                        className="w-full rounded-xl border border-white/10 bg-background px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base text-text-primary placeholder-text-muted outline-none transition-all focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-medium text-text-primary">Main Benefits & Pain Points</label>
                    <textarea
                      rows={3}
                      placeholder="e.g., Hydrates skin, removes dark spots. Solves dry skin issues."
                      className="w-full resize-none rounded-xl border border-white/10 bg-background px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base text-text-primary placeholder-text-muted outline-none transition-all focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan"
                    />
                  </div>
                  <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-medium text-text-primary">Selling Angle</label>
                      <input
                        type="text"
                        placeholder="e.g., Before/After Soft Sell"
                        className="w-full rounded-xl border border-white/10 bg-background px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base text-text-primary placeholder-text-muted outline-none transition-all focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-medium text-text-primary">Marketplace CTA</label>
                      <input
                        type="text"
                        placeholder="e.g., Cek keranjang kuning"
                        className="w-full rounded-xl border border-white/10 bg-background px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base text-text-primary placeholder-text-muted outline-none transition-all focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Reference & Inspiration (General Only) */}
          {selectedMode === 'general' && (
            <div className="rounded-2xl border border-white/5 bg-surface p-4 sm:p-6 shadow-xl">
              <div className="mb-4 sm:mb-6 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-violet/10">
                  <Youtube className="h-4 w-4 text-accent-violet" />
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-text-primary">
                  Reference & Inspiration <span className="text-text-muted text-sm font-normal">(Optional)</span>
                </h3>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-medium text-text-primary">YouTube Reference Link</label>
                  <input
                    type="url"
                    value={youtubeLink}
                    onChange={(e) => setYoutubeLink(e.target.value)}
                    placeholder="e.g., https://youtube.com/watch?v=..."
                    className="w-full rounded-xl border border-white/10 bg-background px-3 py-2 sm:px-4 sm:py-3 text-sm sm:text-base text-text-primary placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                  />
                  <p className="mt-2 text-xs text-text-muted">Provide a link to a video with the style, pacing, or format you want to mimic.</p>
                </div>
                <UploadDropzone 
                  label="Reference Screenshots" 
                  description="Upload screenshots of the visual style, editing techniques, or channel aesthetic."
                  maxFiles={3}
                />
              </div>
            </div>
          )}

          {/* Asset Upload (Affiliate Only) */}
          {selectedMode === 'affiliate' && (
            <div className="rounded-2xl border border-white/5 bg-surface p-4 sm:p-6 shadow-xl">
              <div className="mb-4 sm:mb-6 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-cyan/10">
                  <ShoppingBag className="h-4 w-4 text-accent-cyan" />
                </div>
                <h3 className="font-display text-base sm:text-lg font-semibold text-text-primary">Product Assets</h3>
              </div>
              <div className="space-y-6">
                <UploadDropzone 
                  label="Product Images" 
                  description="Upload clear, high-quality images of the product. These will be used for AI visual generation."
                  maxFiles={3}
                />
                <div className="grid gap-6 sm:grid-cols-2">
                  <UploadDropzone 
                    label="Background Reference (Optional)" 
                    description="Upload a lifestyle or studio background."
                    maxFiles={1}
                  />
                  <UploadDropzone 
                    label="Model Reference (Optional)" 
                    description="Upload a talent or model reference."
                    maxFiles={1}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Content Parameters */}
          <div className="rounded-2xl border border-white/5 bg-surface p-4 sm:p-6 shadow-xl">
            <h3 className="mb-4 sm:mb-6 font-display text-base sm:text-lg font-semibold text-text-primary">Content Parameters</h3>
            <div className="space-y-4 sm:space-y-6">
              <div>
                <label className="mb-2 sm:mb-3 block text-xs sm:text-sm font-medium text-text-primary">Visual Style</label>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {visualStyles.map((style) => (
                    <button
                      key={style}
                      onClick={() => setSelectedVisualStyle(style)}
                      className={`rounded-full border px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium transition-all ${
                        selectedVisualStyle === style
                          ? 'border-accent-violet bg-accent-violet/10 text-text-primary'
                          : 'border-white/10 bg-background text-text-secondary hover:border-white/20 hover:text-text-primary'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 sm:mb-3 block text-xs sm:text-sm font-medium text-text-primary">Platform</label>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {platforms.map((platform) => (
                    <button
                      key={platform}
                      onClick={() => setSelectedPlatform(platform)}
                      className={`rounded-full border px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium transition-all ${
                        selectedPlatform === platform
                          ? 'border-accent-violet bg-accent-violet/10 text-text-primary'
                          : 'border-white/10 bg-background text-text-secondary hover:border-white/20 hover:text-text-primary'
                      }`}
                    >
                      {platform}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 sm:mb-3 block text-xs sm:text-sm font-medium text-text-primary">Tone & Style</label>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {currentTones.map((tone) => (
                    <button
                      key={tone}
                      onClick={() => setSelectedTone(tone)}
                      className={`rounded-full border px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium transition-all ${
                        selectedTone === tone
                          ? 'border-accent-blue bg-accent-blue/10 text-text-primary'
                          : 'border-white/10 bg-background text-text-secondary hover:border-white/20 hover:text-text-primary'
                      }`}
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 sm:mb-3 block text-xs sm:text-sm font-medium text-text-primary">Target Duration</label>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {durations.map((duration) => (
                    <button
                      key={duration}
                      onClick={() => setSelectedDuration(duration)}
                      className={`rounded-full border px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium transition-all ${
                        selectedDuration === duration
                          ? 'border-accent-cyan bg-accent-cyan/10 text-text-primary'
                          : 'border-white/10 bg-background text-text-secondary hover:border-white/20 hover:text-text-primary'
                      }`}
                    >
                      {duration}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Summary & Action */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div className={cn(
            "sticky top-20 sm:top-24 rounded-2xl border p-4 sm:p-6 shadow-2xl bg-surface-elevated",
            selectedMode === 'affiliate' ? "border-accent-cyan/30" : "border-accent-violet/30"
          )}>
            <div className="mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
              <div className={cn(
                "flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-gradient-to-br",
                selectedMode === 'affiliate' ? "from-accent-cyan to-accent-blue" : "from-accent-violet to-accent-blue"
              )}>
                {selectedMode === 'affiliate' ? (
                  <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                ) : (
                  <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                )}
              </div>
              <h3 className="font-display text-base sm:text-lg font-semibold text-text-primary">Project Summary</h3>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-3 sm:pb-4">
                <span className="text-xs sm:text-sm text-text-muted">Mode</span>
                <span className="text-xs sm:text-sm font-medium text-text-primary capitalize">{selectedMode}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-3 sm:pb-4">
                <span className="text-xs sm:text-sm text-text-muted">Style</span>
                <span className="text-xs sm:text-sm font-medium text-text-primary">{selectedVisualStyle}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-3 sm:pb-4">
                <span className="text-xs sm:text-sm text-text-muted">Platform</span>
                <span className="text-xs sm:text-sm font-medium text-text-primary">{selectedPlatform}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-3 sm:pb-4">
                <span className="text-xs sm:text-sm text-text-muted">Tone</span>
                <span className="text-xs sm:text-sm font-medium text-text-primary">{selectedTone}</span>
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-3 sm:pb-4">
                <span className="text-xs sm:text-sm text-text-muted">Duration</span>
                <span className="text-xs sm:text-sm font-medium text-text-primary">{selectedDuration}</span>
              </div>
              <div className="flex items-center justify-between pb-1 sm:pb-2">
                <span className="text-xs sm:text-sm text-text-muted">Cost</span>
                <span className="flex items-center gap-1 text-xs sm:text-sm font-medium text-accent-cyan">
                  <Sparkles className="h-3 w-3" />
                  {selectedMode === 'affiliate' ? '8 Credits' : '5 Credits'}
                </span>
              </div>
            </div>

            <Link
              href={`/dashboard/workspace?mode=${selectedMode}`}
              onClick={() => {
                const dataToSave = {
                  mode: selectedMode,
                  visualStyle: selectedVisualStyle,
                  platform: selectedPlatform,
                  tone: selectedTone,
                  duration: selectedDuration,
                  title: projectTitle,
                  niche: niche,
                  idea: mainIdea,
                  audience: targetAudience,
                  goal: contentGoal,
                  youtubeLink: youtubeLink,
                };
                sessionStorage.setItem('wmx_project_data', JSON.stringify(dataToSave));
              }}
              className={cn(
                "group mt-6 sm:mt-8 flex w-full items-center justify-center gap-2 rounded-xl py-3 sm:py-4 text-sm font-bold text-white shadow-lg transition-all hover:scale-[1.02]",
                selectedMode === 'affiliate' 
                  ? "bg-gradient-to-r from-accent-cyan to-accent-blue hover:shadow-accent-cyan/25" 
                  : "bg-gradient-to-r from-accent-violet to-accent-blue hover:shadow-accent-violet/25"
              )}
            >
              Generate Hooks
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            
            <p className="mt-3 sm:mt-4 text-center text-[10px] sm:text-xs text-text-muted">
              This will consume {selectedMode === 'affiliate' ? '8' : '5'} credits from your balance.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

