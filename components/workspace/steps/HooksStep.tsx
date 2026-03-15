import { Sparkles, CheckCircle2, RefreshCw, ShoppingBag } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface HooksStepProps {
  mode?: 'general' | 'affiliate';
}

const generalHooks = [
  { id: 1, type: 'Controversial', score: 98, text: "Stop using ChatGPT for design. Here are 5 AI tools that will actually 10x your workflow." },
  { id: 2, type: 'Educational', score: 92, text: "The secret to perfect UI design isn't talent. It's this one simple framework." },
  { id: 3, type: 'Storytelling', score: 88, text: "I spent 100 hours testing AI design tools so you don't have to. Here's the winner." },
  { id: 4, type: 'Curiosity', score: 95, text: "Why 90% of freelance designers are losing clients to AI (and how to be the 10%)." },
];

const affiliateHooks = [
  { id: 1, type: 'Problem/Solution', score: 96, text: "If your skin looks like this in the morning, you're using the wrong serum. Watch this." },
  { id: 2, type: 'UGC Review', score: 94, text: "TikTok made me buy it, but is the Lumina Serum actually worth the hype? Let's test it." },
  { id: 3, type: 'Before/After', score: 91, text: "How I cleared my dark spots in 2 weeks without expensive treatments." },
  { id: 4, type: 'Urgent Promo', score: 89, text: "Stop scrolling! The serum everyone is talking about is finally back in stock." },
];

export function HooksStep({ mode = 'affiliate' }: HooksStepProps) {
  const [selectedHook, setSelectedHook] = useState<number | null>(1);
  const hooks = mode === 'affiliate' ? affiliateHooks : generalHooks;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-text-primary">Select a Hook</h2>
          <p className="text-sm text-text-secondary mt-1">Choose the opening line that best fits your content.</p>
        </div>
        <Button variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Regenerate (2 Credits)
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {hooks.map((hook) => {
          const isSelected = selectedHook === hook.id;
          return (
            <Card 
              key={hook.id} 
              className={cn(
                "relative cursor-pointer p-6 transition-all duration-200 border-2",
                isSelected 
                  ? mode === 'affiliate' 
                    ? "border-accent-cyan bg-surface-elevated shadow-[0_0_20px_rgba(6,182,212,0.1)]" 
                    : "border-accent-violet bg-surface-elevated shadow-[0_0_20px_rgba(139,92,246,0.1)]"
                  : "border-white/5 bg-surface hover:border-white/10 hover:bg-surface-elevated"
              )}
              onClick={() => setSelectedHook(hook.id)}
            >
              {isSelected && (
                <div className={cn(
                  "absolute -top-3 -right-3 rounded-full p-1",
                  mode === 'affiliate' ? "bg-accent-cyan text-black" : "bg-accent-violet text-white"
                )}>
                  <CheckCircle2 className="h-5 w-5" />
                </div>
              )}
              
              <div className="flex items-center justify-between mb-4">
                <span className={cn(
                  "text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md",
                  mode === 'affiliate' ? "bg-accent-cyan/10 text-accent-cyan" : "bg-accent-violet/10 text-accent-violet"
                )}>
                  {hook.type}
                </span>
                <span className="text-xs font-medium text-text-muted flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  Score: {hook.score}
                </span>
              </div>
              <p className="text-base text-text-primary leading-relaxed font-medium">"{hook.text}"</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
