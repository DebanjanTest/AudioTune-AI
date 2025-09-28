"use client";

import type { FC } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Play, Pause, Music, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { useState, useRef, useEffect } from 'react';

interface PreviewPlayerProps {
  originalAudioUri: string | null;
  previewAudioUri: string | null;
  isLoading: boolean;
}

export const PreviewPlayer: FC<PreviewPlayerProps> = ({ originalAudioUri, previewAudioUri, isLoading }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const activeAudioUri = previewAudioUri || originalAudioUri;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const setAudioData = () => {
      setDuration(audio.duration);
      setCurrentTime(audio.currentTime);
    }
    const setAudioTime = () => {
      if (audio.duration) { // Ensure duration is available before setting time
        setCurrentTime(audio.currentTime);
      }
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("loadeddata", setAudioData);
    audio.addEventListener("timeupdate", setAudioTime);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    if (previewAudioUri && !isLoading) {
      audio.play().catch(e => console.error("Autoplay was prevented.", e));
    }

    return () => {
      audio.removeEventListener("loadeddata", setAudioData);
      audio.removeEventListener("timeupdate", setAudioTime);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    }
  }, [previewAudioUri, isLoading]);


  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
  };

  const handleSliderChange = (value: number[]) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value[0];
    setCurrentTime(value[0]);
  };

  const formatTime = (time: number) => {
    if (isNaN(time) || time === Infinity) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <Music className="h-6 w-6 text-primary" />
            Audio Preview
        </CardTitle>
        <CardDescription>
          {previewAudioUri ? "Previewing AI-enhanced audio. " : "Original audio loaded. "}
          The preview will loop automatically.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center h-24">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <audio ref={audioRef} src={activeAudioUri || undefined} loop />
            <Button onClick={togglePlayPause} size="icon" style={{width: '48px', height: '48px'}} className="rounded-full flex-shrink-0" disabled={!activeAudioUri}>
              {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-1" />}
            </Button>
            <div className="flex-grow flex items-center gap-3">
                <span className="text-sm text-muted-foreground w-12 text-center tabular-nums">{formatTime(currentTime)}</span>
                <Slider
                    value={[currentTime]}
                    max={duration || 1}
                    step={0.1}
                    onValueChange={handleSliderChange}
                    disabled={!activeAudioUri || !duration}
                />
                <span className="text-sm text-muted-foreground w-12 text-center tabular-nums">{formatTime(duration)}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
