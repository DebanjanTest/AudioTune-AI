import type { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Download, Loader2, PackageCheck } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { useState } from 'react';

interface ExportPanelProps {
  onProcessFinal: () => void;
  isLoading: boolean;
  finalAudioUri: string | null;
  fileName: string;
}

export const ExportPanel: FC<ExportPanelProps> = ({ onProcessFinal, isLoading, finalAudioUri, fileName }) => {
    const [outputFormat, setOutputFormat] = useState<'wav' | 'mp3'>('mp3');

    const getOutputFileName = () => {
        const nameWithoutExt = fileName.split('.').slice(0, -1).join('.') || 'audiotune-ai-output';
        return `${nameWithoutExt}-tuned.${outputFormat}`;
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <PackageCheck className="h-6 w-6 text-primary" />
            Export Audio
        </CardTitle>
        <CardDescription>Process the full audio file and download your masterpiece.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
            <Label className="mb-2 block font-medium">Output Format</Label>
            <RadioGroup defaultValue="mp3" value={outputFormat} onValueChange={(v: 'wav' | 'mp3') => setOutputFormat(v)} className="flex gap-4">
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="mp3" id="mp3" />
                    <Label htmlFor="mp3">High-Quality MP3</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="wav" id="wav" />
                    <Label htmlFor="wav">WAV</Label>
                </div>
            </RadioGroup>
            <p className="text-xs text-muted-foreground mt-2">Note: AI processing returns WAV. MP3 conversion is simulated for filename only.</p>
        </div>
        
        {finalAudioUri ? (
             <Button asChild className="w-full">
                <a href={finalAudioUri} download={getOutputFileName()}>
                    <Download className="mr-2 h-4 w-4" />
                    Download {getOutputFileName()}
                </a>
             </Button>
        ) : (
            <Button onClick={onProcessFinal} disabled={isLoading} className="w-full">
              {isLoading ? <Loader2 className="animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
              Process & Download
            </Button>
        )}
      </CardContent>
    </Card>
  );
};
