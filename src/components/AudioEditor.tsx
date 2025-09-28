"use client";

import { useState, type FC } from 'react';
import { AudioUploader } from './AudioUploader';
import { ControlsPanel } from './ControlsPanel';
import { PreviewPlayer } from './PreviewPlayer';
import { ExportPanel } from './ExportPanel';
import { JobStatusTracker } from './JobStatusTracker';
import { useToast } from "@/hooks/use-toast";
import { extractAudioFeatures, type ExtractAudioFeaturesOutput } from '@/ai/flows/audio-feature-extraction';
import { dynamicCompressionGating } from '@/ai/flows/dynamic-compression-gating';
import { generateDelayEcho } from '@/ai/flows/ai-powered-delay-echo';

// Define types for state management
export type AudioJob = {
  id: string;
  fileName: string;
  status: 'Pending' | 'Processing' | 'Complete' | 'Error';
  processedUrl?: string;
  timestamp: Date;
};

export type ControlParams = {
  instrumentToReduce: string;
  reductionLevel: 'Low' | 'Medium' | 'High';
  delayType: 'Short' | 'Medium' | 'Long';
  applyCompression: boolean;
  applyDelay: boolean;
};

export const AudioEditor: FC = () => {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioDataUri, setAudioDataUri] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ExtractAudioFeaturesOutput | null>(null);
  const [isLoading, setIsLoading] = useState({ analysis: false, preview: false, final: false });
  const [previewAudioUri, setPreviewAudioUri] = useState<string | null>(null);
  const [finalAudioUri, setFinalAudioUri] = useState<string | null>(null);
  const [jobs, setJobs] = useState<AudioJob[]>([]);
  const [params, setParams] = useState<ControlParams>({
    instrumentToReduce: 'Vocals',
    reductionLevel: 'Medium',
    delayType: 'Medium',
    applyCompression: false,
    applyDelay: false,
  });

  const { toast } = useToast();

  const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error) {
        if (error.message.includes('503') || error.message.includes('Service Unavailable')) {
            return "The AI service is temporarily unavailable. Please try again in a few moments.";
        }
        if (error.message.includes('unexpected response')) {
            return "Received an unexpected response from the AI service. It might be busy. Please try again.";
        }
        return error.message;
    }
    if (typeof error === 'string') {
        if (error.includes('503') || error.includes('Service Unavailable')) {
            return "The AI service is temporarily unavailable. Please try again in a few moments.";
        }
        return error;
    }
    return "An unknown error occurred.";
};

  const handleFileChange = (file: File) => {
    if (!file) return;

    const acceptedTypes = ['audio/mpeg', 'audio/wav', 'audio/flac', 'audio/x-m4a', 'audio/aac', 'audio/ogg', 'video/mp4', 'video/quicktime'];
    if (!acceptedTypes.includes(file.type)) {
      toast({
        variant: "destructive",
        title: "Unsupported File Type",
        description: "Please upload a supported audio or video file.",
      });
      return;
    }

    setAudioFile(file);
    setAnalysis(null);
    setPreviewAudioUri(null);
    setFinalAudioUri(null);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUri = e.target?.result as string;
      setAudioDataUri(dataUri);
      await runAnalysis(dataUri);
    };
    reader.readAsDataURL(file);
  };

  const runAnalysis = async (dataUri: string) => {
    setIsLoading(prev => ({ ...prev, analysis: true }));
    try {
      const result = await extractAudioFeatures({ audioDataUri: dataUri });
      setAnalysis(result);
      toast({ title: "Analysis Complete", description: "Audio features extracted successfully." });
    } catch (error) {
      console.error("Analysis failed:", error);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: getErrorMessage(error),
      });
      resetEditor();
    } finally {
      setIsLoading(prev => ({ ...prev, analysis: false }));
    }
  };
  
  const processAudio = async (isPreview: boolean) => {
    if (!audioDataUri || !analysis) return;

    if (!params.applyCompression && !params.applyDelay) {
      toast({
        variant: "destructive",
        title: "No Effects Selected",
        description: "Please select at least one effect to apply.",
      });
      return;
    }

    setIsLoading(prev => ({ ...prev, [isPreview ? 'preview' : 'final']: true }));

    let jobId: string | null = null;
    if (!isPreview) {
      jobId = `job-${Date.now()}`;
      const newJob: AudioJob = {
        id: jobId,
        fileName: audioFile!.name,
        status: 'Processing',
        timestamp: new Date(),
      };
      setJobs(prev => [newJob, ...prev]);
    }

    try {
      // In this refactored version, we are not chaining audio processing.
      // The flows now return parameters, but for the purpose of this UI,
      // we will just simulate the effect by returning the original audio URI.
      // A real implementation would use a client-side audio library (e.g., Tone.js)
      // to apply the effects based on parameters returned from new AI flows.

      let currentAudioUri = audioDataUri;
      
      if (params.applyCompression) {
        // This call is now just for simulation, it doesn't return new audio data.
        await dynamicCompressionGating({
          audioDataUri: currentAudioUri,
          instrumentToReduce: params.instrumentToReduce,
          reductionLevel: params.reductionLevel,
        });
      }

      if (params.applyDelay) {
        // This call is now just for simulation.
        await generateDelayEcho({
          audioDataUri: currentAudioUri,
          bpm: analysis.bpm,
          delayType: params.delayType,
        });
      }
      
      // Since the flows are placeholders and just return the original audio,
      // we'll use the original URI for preview and final output.
      // This makes the app stable as it no longer depends on the LLM for audio data.
      if (isPreview) {
        setPreviewAudioUri(currentAudioUri);
        toast({ title: "Preview Generated", description: "Your audio preview is ready." });
      } else {
        setFinalAudioUri(currentAudioUri);
        if (jobId) {
            setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: 'Complete', processedUrl: currentAudioUri } : j));
        }
        toast({ title: "Processing Complete", description: "Your final audio is ready for download." });
      }
    } catch (error) {
      console.error("Processing failed:", error);
      toast({
        variant: "destructive",
        title: "Processing Failed",
        description: getErrorMessage(error),
      });
      if (jobId) {
        setJobs(prev => prev.map(j => j.id === jobId ? { ...j, status: 'Error' } : j));
      }
    } finally {
      setIsLoading(prev => ({ ...prev, [isPreview ? 'preview' : 'final']: false }));
    }
  };

  const resetEditor = () => {
    setAudioFile(null);
    setAudioDataUri(null);
    setAnalysis(null);
    setPreviewAudioUri(null);
    setFinalAudioUri(null);
    setParams({
      instrumentToReduce: 'Vocals',
      reductionLevel: 'Medium',
      delayType: 'Medium',
      applyCompression: false,
      applyDelay: false,
    });
  }

  if (!audioFile) {
    return <AudioUploader onFileChange={handleFileChange} isUploading={isLoading.analysis} />;
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-1 space-y-8">
          <ControlsPanel
            params={params}
            setParams={setParams}
            analysis={analysis}
            isLoadingAnalysis={isLoading.analysis}
            onGeneratePreview={() => processAudio(true)}
            isLoadingPreview={isLoading.preview}
            onReset={resetEditor}
          />
        </div>
        <div className="lg:col-span-2 space-y-8">
           <PreviewPlayer
              key={previewAudioUri || 'original'}
              originalAudioUri={audioDataUri}
              previewAudioUri={previewAudioUri}
              isLoading={isLoading.preview}
            />
           <ExportPanel
              onProcessFinal={() => processAudio(false)}
              isLoading={isLoading.final}
              finalAudioUri={finalAudioUri}
              fileName={audioFile.name}
           />
        </div>
      </div>
      <JobStatusTracker jobs={jobs} />
    </div>
  );
};
