"use client";

import { UploadCloud, Loader2 } from 'lucide-react';
import { useState, type FC, type DragEvent } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

interface AudioUploaderProps {
  onFileChange: (file: File) => void;
  isUploading: boolean;
}

export const AudioUploader: FC<AudioUploaderProps> = ({ onFileChange, isUploading }) => {
  const [isDragActive, setIsDragActive] = useState(false);

  const handleFileSelect = (files: FileList | null) => {
    if (files && files.length > 0) {
      onFileChange(files[0]);
    }
  };

  const handleDrag = (e: DragEvent<HTMLFormElement | HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    handleFileSelect(e.dataTransfer.files);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto animate-in fade-in-50 duration-500">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-headline">Upload Your Audio</CardTitle>
        <CardDescription>Drag & drop or click to upload a file for processing.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="w-full h-64" onDragEnter={handleDrag}>
          <label
            htmlFor="dropzone-file"
            className={`flex flex-col items-center justify-center w-full h-full border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-accent transition-colors
            ${isDragActive ? 'border-primary' : 'border-border'}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            {isUploading ? (
              <>
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 text-lg text-muted-foreground">Analyzing Audio...</p>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
                <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                <p className="mb-2 text-sm text-muted-foreground">
                  <span className="font-semibold text-primary">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-muted-foreground">MP3, WAV, FLAC, M4A, AAC, OGG, MP4, MOV</p>
              </div>
            )}
            <input id="dropzone-file" type="file" className="hidden" onChange={(e) => handleFileSelect(e.target.files)} accept="audio/*,video/mp4,video/quicktime" />
          </label>
        </form>
      </CardContent>
    </Card>
  );
};
