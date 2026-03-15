'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { 
  FileText, 
  Lightbulb, 
  PenTool, 
  Image as ImageIcon, 
  Mic, 
  Type, 
  Hash, 
  Download,
  Sparkles,
  RefreshCw,
  Zap
} from 'lucide-react';
import { BriefStep } from '@/components/workspace/steps/BriefStep';
import { HooksStep } from '@/components/workspace/steps/HooksStep';
import { ScriptStep } from '@/components/workspace/steps/ScriptStep';
import { VisualsStep } from '@/components/workspace/steps/VisualsStep';
import { VoiceStep } from '@/components/workspace/steps/VoiceStep';
import { SubtitlesStep } from '@/components/workspace/steps/SubtitlesStep';
import { SeoStep } from '@/components/workspace/steps/SeoStep';
import { ExportStep } from '@/components/workspace/steps/ExportStep';

const steps = [
  { id: 'brief', name: 'Brief', icon: FileText },
  { id: 'hooks', name: 'Hooks', icon: Lightbulb },
  { id: 'script', name: 'Script', icon: PenTool },
  { id: 'visuals', name: 'Visuals', icon: ImageIcon },
  { id: 'voice', name: 'Voice', icon: Mic },
  { id: 'subtitles', name: 'Subtitles', icon: Type },
  { id: 'seo', name: 'SEO & Caption', icon: Hash },
  { id: 'export', name: 'Export', icon: Download },
];

function WorkspaceContent() {
  const searchParams = useSearchParams();
  const modeParam = searchParams.get('mode');
  
  const [activeStep, setActiveStep] = useState(steps[0].id);
  const [isGenerating, setIsGenerating] = useState(false);
  const [projectMode, setProjectMode] = useState<'general' | 'affiliate'>('general');
  const [projectData, setProjectData] = useState({}); // Mock data

  useEffect(() => {
    if (modeParam === 'affiliate' || modeParam === 'general') {
      setProjectMode(modeParam);
    }
    
    // Load saved project data
    const savedData = sessionStorage.getItem('wmx_project_data');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setProjectData(parsed);
        if (parsed.mode === 'affiliate' || parsed.mode === 'general') {
          setProjectMode(parsed.mode);
        }
      } catch (e) {
        console.error('Failed to parse saved project data', e);
      }
    }
  }, [modeParam]);

  return (
    <div className="flex h-screen w-full bg-background text-text-primary overflow-hidden flex-col lg:flex-row">
      {/* Mobile Header & Steps */}
      <div className="lg:hidden flex flex-col border-b border-white/5 bg-surface flex-shrink-0">
        <div className="flex items-center justify-between p-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-accent-violet to-accent-blue flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-display text-base font-bold tracking-tight">WMX Studio</span>
          </div>
        </div>
        <div className="flex overflow-x-auto p-2 gap-2 scrollbar-hide">
          {steps.map((step) => {
            const isActive = activeStep === step.id;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={cn(
                  'flex whitespace-nowrap items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-all duration-200',
                  isActive
                    ? 'bg-surface-elevated text-text-primary'
                    : 'text-text-secondary hover:bg-surface-elevated/50 hover:text-text-primary'
                )}
              >
                <step.icon className={cn("h-3 w-3", isActive ? "text-accent-violet" : "text-text-muted")} />
                {step.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Left Sidebar - Steps (Desktop) */}
      <div className="hidden lg:flex w-72 flex-shrink-0 border-r border-white/5 p-6 flex-col bg-surface">
        <div className="mb-10 flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-accent-violet to-accent-blue flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight">WMX Studio</span>
        </div>
        
        <nav className="space-y-1 flex-1">
          {steps.map((step) => {
            const isActive = activeStep === step.id;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-surface-elevated text-text-primary'
                    : 'text-text-secondary hover:bg-surface-elevated/50 hover:text-text-primary'
                )}
              >
                <step.icon className={cn("h-4 w-4", isActive ? "text-accent-violet" : "text-text-muted")} />
                {step.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Center Area - Main Editor */}
      <div className="flex-1 flex flex-col overflow-hidden bg-background">
        {/* Top Action Bar */}
        <div className="h-16 lg:h-20 border-b border-white/5 flex items-center justify-between px-4 lg:px-8 bg-surface/50 backdrop-blur-md flex-shrink-0">
          <h1 className="font-display text-lg lg:text-xl font-semibold tracking-tight">
            {steps.find(s => s.id === activeStep)?.name}
          </h1>
          <div className="flex items-center gap-2 lg:gap-3">
            <Button variant="ghost" size="sm" onClick={() => console.log('Regenerate')} className="hidden sm:flex">
              <RefreshCw className="h-4 w-4 mr-2" />
              Regenerate
            </Button>
            <Button variant="ghost" size="sm" onClick={() => console.log('Regenerate')} className="sm:hidden px-2">
              <RefreshCw className="h-4 w-4" />
            </Button>
            <Button size="sm" onClick={() => console.log('Save')} className="hidden sm:flex">
              <Zap className="h-4 w-4 mr-2" />
              Save Progress
            </Button>
            <Button size="sm" onClick={() => console.log('Save')} className="sm:hidden px-2">
              <Zap className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Dynamic Content Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 flex flex-col">
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="max-w-4xl mx-auto"
              >
                {activeStep === 'brief' && <BriefStep mode={projectMode} data={projectData} />}
                {activeStep === 'hooks' && <HooksStep mode={projectMode} />}
                {activeStep === 'script' && <ScriptStep mode={projectMode} />}
                {activeStep === 'visuals' && <VisualsStep mode={projectMode} />}
                {activeStep === 'voice' && <VoiceStep />}
                {activeStep === 'subtitles' && <SubtitlesStep />}
                {activeStep === 'seo' && <SeoStep mode={projectMode} />}
                {activeStep === 'export' && <ExportStep />}
              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* Bottom Navigation */}
          <div className="max-w-4xl mx-auto w-full mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
            <Button 
              variant="outline" 
              onClick={() => {
                const currentIndex = steps.findIndex(s => s.id === activeStep);
                if (currentIndex > 0) setActiveStep(steps[currentIndex - 1].id);
              }}
              disabled={activeStep === steps[0].id}
            >
              Previous
            </Button>
            <Button 
              className="bg-white text-black hover:bg-white/90"
              onClick={() => {
                const currentIndex = steps.findIndex(s => s.id === activeStep);
                if (currentIndex < steps.length - 1) setActiveStep(steps[currentIndex + 1].id);
              }}
              disabled={activeStep === steps[steps.length - 1].id}
            >
              Next Step
            </Button>
          </div>
        </div>
      </div>

      {/* Right Sidebar - Preview */}
      <div className="hidden xl:block w-96 flex-shrink-0 border-l border-white/10 bg-white/5 p-8">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white/50 mb-8">Live Preview</h3>
        <div className="aspect-[9/16] rounded-3xl border border-white/10 bg-black shadow-2xl flex items-center justify-center text-white/20">
          Preview
        </div>
      </div>
    </div>
  );
}

export default function Workspace() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center bg-background text-text-primary">Loading workspace...</div>}>
      <WorkspaceContent />
    </Suspense>
  );
}
