import type { FC } from 'react';
import type { ControlParams } from './AudioEditor';
import type { ExtractAudioFeaturesOutput } from '@/ai/flows/audio-feature-extraction';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Button } from './ui/button';
import { Loader2, SlidersHorizontal, Sparkles, UploadCloud } from 'lucide-react';
import { Skeleton } from './ui/skeleton';
import { Separator } from './ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface ControlsPanelProps {
  params: ControlParams;
  setParams: (params: ControlParams) => void;
  analysis: ExtractAudioFeaturesOutput | null;
  isLoadingAnalysis: boolean;
  onGeneratePreview: () => void;
  isLoadingPreview: boolean;
  onReset: () => void;
}

export const ControlsPanel: FC<ControlsPanelProps> = ({ params, setParams, analysis, isLoadingAnalysis, onGeneratePreview, isLoadingPreview, onReset }) => {
  
  const AnalysisDisplay = () => (
    <div className="grid grid-cols-3 gap-4 text-center">
      <div>
        <Label className="text-xs text-muted-foreground">BPM</Label>
        {isLoadingAnalysis ? <Skeleton className="h-6 w-16 mx-auto mt-1" /> : <p className="text-lg font-bold text-primary">{analysis?.bpm.toFixed(0) ?? '...'}</p>}
      </div>
      <div>
        <Label className="text-xs text-muted-foreground">Pitch</Label>
        {isLoadingAnalysis ? <Skeleton className="h-6 w-16 mx-auto mt-1" /> : <p className="text-lg font-bold text-primary">{analysis?.pitch ?? '...'}</p>}
      </div>
      <div>
        <Label className="text-xs text-muted-foreground">Transients</Label>
        {isLoadingAnalysis ? <Skeleton className="h-6 w-full mx-auto mt-1" /> : <p className="text-sm text-primary truncate" title={analysis?.transientCharacteristics}>{analysis?.transientCharacteristics ?? '...'}</p>}
      </div>
    </div>
  );

  return (
    <TooltipProvider>
    <Card className="sticky top-8">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="font-headline flex items-center gap-2">
                <SlidersHorizontal className="h-6 w-6 text-primary" />
                AI Controls
                </CardTitle>
                <CardDescription>Adjust audio parameters.</CardDescription>
            </div>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0" onClick={onReset}>
                        <UploadCloud className="h-4 w-4" />
                        <span className="sr-only">Upload new file</span>
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Upload new file</p>
                </TooltipContent>
            </Tooltip>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <AnalysisDisplay />
        <Separator />
        
        <div className="space-y-4">
          <div className="flex items-center justify-between space-x-2">
            <Label htmlFor="apply-compression" className="flex flex-col space-y-1">
              <span>Dynamic Scaling</span>
              <span className="font-normal leading-snug text-muted-foreground text-xs">AI-controlled compression/gating.</span>
            </Label>
            <Switch id="apply-compression" checked={params.applyCompression} onCheckedChange={(checked) => setParams({ ...params, applyCompression: checked })} />
          </div>
          {params.applyCompression && (
            <div className="space-y-4 pl-4 border-l-2 border-border ml-2 animate-in fade-in-0 slide-in-from-top-2 duration-300">
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="instrument">Instrument to Reduce</Label>
                <Input id="instrument" value={params.instrumentToReduce} onChange={(e) => setParams({ ...params, instrumentToReduce: e.target.value })} />
              </div>
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="reduction-level">Reduction Level</Label>
                <Select value={params.reductionLevel} onValueChange={(value: 'Low' | 'Medium' | 'High') => setParams({ ...params, reductionLevel: value })}>
                  <SelectTrigger id="reduction-level"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </div>

        <Separator />
        
        <div className="space-y-4">
           <div className="flex items-center justify-between space-x-2">
            <Label htmlFor="apply-delay" className="flex flex-col space-y-1">
              <span>AI Delay & Echo</span>
              <span className="font-normal leading-snug text-muted-foreground text-xs">BPM-synced delay and echo effects.</span>
            </Label>
            <Switch id="apply-delay" checked={params.applyDelay} onCheckedChange={(checked) => setParams({ ...params, applyDelay: checked })} disabled={!analysis} />
          </div>
          {params.applyDelay && (
            <div className="space-y-4 pl-4 border-l-2 border-border ml-2 animate-in fade-in-0 slide-in-from-top-2 duration-300">
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="delay-type">Echo Delay</Label>
                 <Select value={params.delayType} onValueChange={(value: 'Short' | 'Medium' | 'Long') => setParams({ ...params, delayType: value })}>
                  <SelectTrigger id="delay-type"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Short">Short (1/8 Note)</SelectItem>
                    <SelectItem value="Medium">Medium (1/4 Note)</SelectItem>
                    <SelectItem value="Long">Long (1/2 Note)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </div>

        <Separator />
        
        <Button onClick={onGeneratePreview} disabled={isLoadingPreview || (!params.applyCompression && !params.applyDelay)} className="w-full">
          {isLoadingPreview ? <Loader2 className="animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
          Generate Preview
        </Button>
      </CardContent>
    </Card>
    </TooltipProvider>
  );
};
