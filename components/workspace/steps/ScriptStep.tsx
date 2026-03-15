import { RefreshCw, Play, GripVertical } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface ScriptStepProps {
  mode?: 'general' | 'affiliate';
}

const generalScript = [
  { scene: 1, type: 'Hook', text: "Stop using ChatGPT for design. Here are 5 AI tools that will actually 10x your workflow." },
  { scene: 2, type: 'Body', text: "First up is Midjourney v6. The prompt adherence is insane now. You can generate entire UI concepts just by describing them." },
  { scene: 3, type: 'Body', text: "Second is Framer AI. It literally builds the website while you watch, complete with animations and responsive layouts." },
  { scene: 4, type: 'CTA', text: "Save this video so you don't forget these tools, and follow for part 2!" }
];

const affiliateScript = [
  { scene: 1, type: 'Hook', text: "If your skin looks like this in the morning, you're using the wrong serum. Watch this." },
  { scene: 2, type: 'Problem', text: "I used to wake up with dry, dull skin and dark spots that wouldn't fade no matter what I tried." },
  { scene: 3, type: 'Solution', text: "Then I switched to the Lumina Serum. It has 10% Niacinamide and Hyaluronic Acid. Look at this texture!" },
  { scene: 4, type: 'Result', text: "After just 2 weeks, my skin is literally glowing and the dark spots are almost gone." },
  { scene: 5, type: 'CTA', text: "It's finally back in stock. Cek keranjang kuning sekarang sebelum kehabisan lagi!" }
];

export function ScriptStep({ mode = 'affiliate' }: ScriptStepProps) {
  const script = mode === 'affiliate' ? affiliateScript : generalScript;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-text-primary">Script Editor</h2>
          <p className="text-sm text-text-secondary mt-1">Refine your script scene by scene.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Play className="h-4 w-4 mr-2" />
            Preview Flow
          </Button>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Regenerate All
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {script.map((block, idx) => (
          <Card key={idx} className="group relative border-white/5 bg-surface p-0 overflow-hidden transition-all hover:border-white/10">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-white/5 to-white/10 group-hover:from-accent-violet/50 group-hover:to-accent-blue/50 transition-colors" />
            
            <div className="flex">
              <div className="flex items-center justify-center px-3 cursor-grab text-text-muted hover:text-text-primary">
                <GripVertical className="h-4 w-4" />
              </div>
              
              <div className="flex-1 p-5 pl-0">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-surface-elevated text-xs font-bold text-text-secondary">
                      {block.scene}
                    </span>
                    <span className={cn(
                      "text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md",
                      mode === 'affiliate' ? "bg-accent-cyan/10 text-accent-cyan" : "bg-accent-violet/10 text-accent-violet"
                    )}>
                      {block.type}
                    </span>
                  </div>
                  <button className="text-text-muted hover:text-accent-cyan transition-colors opacity-0 group-hover:opacity-100">
                    <RefreshCw className="h-4 w-4" />
                  </button>
                </div>
                
                <textarea 
                  className="w-full resize-none bg-transparent text-base text-text-primary outline-none placeholder-text-muted leading-relaxed"
                  defaultValue={block.text}
                  rows={2}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
