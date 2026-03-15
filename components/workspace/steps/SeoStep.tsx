import { Hash, Copy, RefreshCw, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface SeoStepProps {
  mode?: 'general' | 'affiliate';
}

export function SeoStep({ mode = 'affiliate' }: SeoStepProps) {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-text-primary">SEO & Caption</h2>
          <p className="text-sm text-text-secondary mt-1">Optimize your post for maximum reach.</p>
        </div>
        <Button variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Regenerate All
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-text-primary">Caption</h3>
              <Button variant="ghost" size="sm" className="h-8 px-2 text-text-muted hover:text-text-primary">
                <Copy className="h-4 w-4 mr-1.5" />
                Copy
              </Button>
            </div>
            <textarea 
              className="w-full resize-none rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet leading-relaxed"
              defaultValue={
                mode === 'affiliate' 
                  ? "Say goodbye to dark spots and dull skin! ✨ I've been using the Lumina Serum for 2 weeks and the results are INSANE. It's packed with 10% Niacinamide and Hyaluronic Acid to give you that glass skin glow. \n\nCek keranjang kuning sekarang mumpung lagi restock! 👇"
                  : "Stop using ChatGPT for design. 🛑 Here are 5 AI tools that will actually 10x your workflow and save you hours of manual work. \n\nWhich one are you trying first? Let me know in the comments! 👇"
              }
              rows={6}
            />
          </Card>

          <Card className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-text-primary">Hashtags</h3>
              <Button variant="ghost" size="sm" className="h-8 px-2 text-text-muted hover:text-text-primary">
                <Copy className="h-4 w-4 mr-1.5" />
                Copy
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {(mode === 'affiliate' 
                ? ['#skincareroutine', '#luminaserum', '#glowingskin', '#skincaretips', '#racuntiktok', '#ugc']
                : ['#webdesign', '#uiux', '#aitools', '#designworkflow', '#midjourney', '#framer']
              ).map((tag) => (
                <span key={tag} className="inline-flex items-center rounded-full border border-white/10 bg-surface px-3 py-1 text-xs font-medium text-text-secondary">
                  {tag}
                </span>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-text-primary">Title (YouTube/TikTok)</h3>
              <Button variant="ghost" size="sm" className="h-8 px-2 text-text-muted hover:text-text-primary">
                <Copy className="h-4 w-4 mr-1.5" />
                Copy
              </Button>
            </div>
            <input 
              type="text"
              className="w-full rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
              defaultValue={
                mode === 'affiliate' 
                  ? "Lumina Serum Review: 2 Weeks Results! ✨"
                  : "5 AI Tools Every Designer Needs in 2024"
              }
            />
          </Card>

          <Card className="p-5 space-y-4 border-accent-cyan/20 bg-accent-cyan/5">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-accent-cyan" />
              <h3 className="text-sm font-semibold text-text-primary">SEO Analysis</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Keyword Density</span>
                <span className="font-medium text-emerald-400">Good (2.4%)</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Readability</span>
                <span className="font-medium text-emerald-400">Easy</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Hashtag Count</span>
                <span className="font-medium text-amber-400">Optimal (6)</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
