import { Image as ImageIcon, Wand2, RefreshCw, Upload, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface VisualsStepProps {
  mode?: 'general' | 'affiliate';
}

const generalScenes = [
  { id: 1, text: "Stop using ChatGPT for design. Here are 5 AI tools that will actually 10x your workflow.", prompt: "A frustrated designer sitting at a modern desk, looking at a laptop screen with ChatGPT open. Cinematic lighting, neon accents.", status: 'generated', requiresProduct: false },
  { id: 2, text: "First up is Midjourney v6. The prompt adherence is insane now.", prompt: "Abstract visualization of AI generating a beautiful UI design from text. Glowing particles, futuristic interface.", status: 'pending', requiresProduct: false },
];

const affiliateScenes = [
  { id: 1, text: "If your skin looks like this in the morning, you're using the wrong serum.", prompt: "Close up of dull, dry skin. Soft morning lighting.", status: 'generated', requiresProduct: false },
  { id: 2, text: "Then I switched to the Lumina Serum. It has 10% Niacinamide and Hyaluronic Acid.", prompt: "Product shot of Lumina Serum bottle on a marble pedestal. Water splashes, bright and clean lighting.", status: 'pending', requiresProduct: true },
];

// Mock uploaded assets
const mockProductAssets = [
  { id: 'a1', url: 'https://picsum.photos/seed/serum1/200/200', type: 'product' },
  { id: 'a2', url: 'https://picsum.photos/seed/serum2/200/200', type: 'product' },
  { id: 'a3', url: 'https://picsum.photos/seed/bg1/200/200', type: 'background' },
];

export function VisualsStep({ mode = 'affiliate' }: VisualsStepProps) {
  const scenes = mode === 'affiliate' ? affiliateScenes : generalScenes;
  const [activeScene, setActiveScene] = useState(scenes[0].id);
  const [selectedAssets, setSelectedAssets] = useState<Record<number, string[]>>({});

  const toggleAssetSelection = (sceneId: number, assetId: string) => {
    setSelectedAssets(prev => {
      const current = prev[sceneId] || [];
      if (current.includes(assetId)) {
        return { ...prev, [sceneId]: current.filter(id => id !== assetId) };
      } else {
        return { ...prev, [sceneId]: [...current, assetId] };
      }
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-text-primary">Visual Generation</h2>
          <p className="text-sm text-text-secondary mt-1">Generate or upload visuals for each scene.</p>
        </div>
        <Button variant="outline" size="sm">
          <Wand2 className="h-4 w-4 mr-2" />
          Generate All Missing
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Scene List */}
        <div className="space-y-4 lg:col-span-1">
          {scenes.map((scene) => (
            <Card 
              key={scene.id}
              className={cn(
                "cursor-pointer p-4 transition-all border-2",
                activeScene === scene.id 
                  ? "border-accent-violet bg-surface-elevated shadow-[0_0_20px_rgba(139,92,246,0.1)]" 
                  : "border-white/5 bg-surface hover:border-white/10 hover:bg-surface-elevated"
              )}
              onClick={() => setActiveScene(scene.id)}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-text-muted">SCENE {scene.id}</span>
                {scene.status === 'generated' ? (
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                ) : (
                  <span className="flex h-2 w-2 rounded-full bg-amber-500" />
                )}
              </div>
              <p className="text-sm text-text-primary line-clamp-2">{scene.text}</p>
            </Card>
          ))}
        </div>

        {/* Right Column - Editor */}
        <div className="lg:col-span-2 space-y-6">
          {scenes.map((scene) => scene.id === activeScene && (
            <div key={scene.id} className="space-y-6">
              {/* Image Preview Area */}
              <div className="aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-surface-elevated flex flex-col items-center justify-center relative group">
                {scene.status === 'generated' ? (
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-violet/20 to-accent-blue/20 flex items-center justify-center">
                    <ImageIcon className="h-16 w-16 text-white/20" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <Button variant="outline" size="sm" className="bg-black/50 border-white/20">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Regenerate
                      </Button>
                      <Button variant="outline" size="sm" className="bg-black/50 border-white/20">
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Custom
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center space-y-4">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
                      <ImageIcon className="h-8 w-8 text-text-muted" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary mb-1">No visual generated yet</p>
                      <p className="text-xs text-text-muted">Review the prompt below and generate.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Product Asset Selection (Affiliate Mode Only) */}
              {mode === 'affiliate' && scene.requiresProduct && (
                <Card className="p-5 space-y-4 border-accent-cyan/20 bg-accent-cyan/5">
                  <div className="flex items-center gap-2 mb-2">
                    <ShoppingBag className="h-4 w-4 text-accent-cyan" />
                    <h3 className="text-sm font-semibold text-text-primary">Select Product References</h3>
                  </div>
                  <p className="text-xs text-text-secondary">Choose which uploaded assets to use as reference for this scene's generation.</p>
                  
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {mockProductAssets.map((asset) => {
                      const isSelected = (selectedAssets[scene.id] || []).includes(asset.id);
                      return (
                        <div 
                          key={asset.id}
                          onClick={() => toggleAssetSelection(scene.id, asset.id)}
                          className={cn(
                            "relative h-20 w-20 flex-shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all",
                            isSelected ? "border-accent-cyan" : "border-transparent hover:border-white/20"
                          )}
                        >
                          <img src={asset.url} alt="Asset" className="h-full w-full object-cover opacity-80" />
                          {isSelected && (
                            <div className="absolute inset-0 bg-accent-cyan/20 flex items-center justify-center">
                              <CheckCircle2 className="h-6 w-6 text-white drop-shadow-md" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </Card>
              )}

              {/* Prompt Editor */}
              <Card className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-text-primary">Image Prompt</h3>
                </div>
                <textarea 
                  className="w-full resize-none rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-all focus:border-accent-violet focus:ring-1 focus:ring-accent-violet"
                  defaultValue={scene.prompt}
                  rows={3}
                />
                <div className="flex justify-end gap-3">
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Instead
                  </Button>
                  <Button size="sm" className="bg-gradient-to-r from-accent-violet to-accent-blue text-white border-none">
                    <Wand2 className="h-4 w-4 mr-2" />
                    Generate Image
                  </Button>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
