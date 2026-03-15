import { Mic, Play, Volume2, Wand2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const voices = [
  { id: 'v1', name: 'Marcus', type: 'Deep & Authoritative', gender: 'Male', preview: true },
  { id: 'v2', name: 'Sarah', type: 'Warm & Engaging', gender: 'Female', preview: true },
  { id: 'v3', name: 'Alex', type: 'Energetic & Fast', gender: 'Male', preview: true },
  { id: 'v4', name: 'Emma', type: 'Professional & Clear', gender: 'Female', preview: true },
];

export function VoiceStep() {
  const [selectedVoice, setSelectedVoice] = useState(voices[0].id);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-text-primary">Voice-over</h2>
          <p className="text-sm text-text-secondary mt-1">Select an AI voice and generate the audio track.</p>
        </div>
        <Button size="sm" className="bg-gradient-to-r from-accent-violet to-accent-blue text-white border-none">
          <Wand2 className="h-4 w-4 mr-2" />
          Generate Audio
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-text-primary mb-4">Select Voice</h3>
          {voices.map((voice) => (
            <Card 
              key={voice.id}
              className={cn(
                "cursor-pointer p-4 transition-all flex items-center justify-between border-2",
                selectedVoice === voice.id 
                  ? "border-accent-violet bg-surface-elevated shadow-[0_0_20px_rgba(139,92,246,0.1)]" 
                  : "border-white/5 bg-surface hover:border-white/10 hover:bg-surface-elevated"
              )}
              onClick={() => setSelectedVoice(voice.id)}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full",
                  selectedVoice === voice.id ? "bg-accent-violet/20 text-accent-violet" : "bg-white/5 text-text-muted"
                )}>
                  <Mic className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-text-primary">{voice.name}</p>
                  <p className="text-xs text-text-muted">{voice.type} • {voice.gender}</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full">
                <Play className="h-4 w-4" />
              </Button>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card className="p-6 flex flex-col items-center justify-center min-h-[300px] text-center space-y-4 border-white/5 bg-surface-elevated">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
              <Volume2 className="h-8 w-8 text-text-muted" />
            </div>
            <div>
              <p className="text-sm font-medium text-text-primary mb-1">No audio generated yet</p>
              <p className="text-xs text-text-secondary max-w-[250px] mx-auto">
                Select a voice and click generate to create the voice-over track for your script.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
