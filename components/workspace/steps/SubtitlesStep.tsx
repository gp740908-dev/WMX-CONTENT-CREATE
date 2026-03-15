import { Type, Wand2, Settings2, Download } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const styles = [
  { id: 's1', name: 'Hormozi Style', description: 'Bold, dynamic, word-by-word highlighting' },
  { id: 's2', name: 'Cinematic', description: 'Elegant, fade-in, lower thirds' },
  { id: 's3', name: 'Minimalist', description: 'Clean, simple, easy to read' },
  { id: 's4', name: 'Karaoke', description: 'Color fill as words are spoken' },
];

export function SubtitlesStep() {
  const [selectedStyle, setSelectedStyle] = useState(styles[0].id);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-text-primary">Subtitles</h2>
          <p className="text-sm text-text-secondary mt-1">Generate and style your video captions.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Download SRT
          </Button>
          <Button size="sm" className="bg-gradient-to-r from-accent-violet to-accent-blue text-white border-none">
            <Wand2 className="h-4 w-4 mr-2" />
            Generate Captions
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-text-primary mb-4">Subtitle Style</h3>
          {styles.map((style) => (
            <Card 
              key={style.id}
              className={cn(
                "cursor-pointer p-4 transition-all border-2",
                selectedStyle === style.id 
                  ? "border-accent-violet bg-surface-elevated shadow-[0_0_20px_rgba(139,92,246,0.1)]" 
                  : "border-white/5 bg-surface hover:border-white/10 hover:bg-surface-elevated"
              )}
              onClick={() => setSelectedStyle(style.id)}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-lg",
                  selectedStyle === style.id ? "bg-accent-violet/20 text-accent-violet" : "bg-white/5 text-text-muted"
                )}>
                  <Type className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-text-primary">{style.name}</p>
                  <p className="text-xs text-text-muted">{style.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card className="p-6 flex flex-col items-center justify-center min-h-[300px] text-center space-y-4 border-white/5 bg-surface-elevated">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
              <Settings2 className="h-8 w-8 text-text-muted" />
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary mb-1">No subtitles generated yet</p>
              <p className="text-xs text-text-secondary max-w-[250px] mx-auto">
                Generate audio first, then create synchronized subtitles.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
