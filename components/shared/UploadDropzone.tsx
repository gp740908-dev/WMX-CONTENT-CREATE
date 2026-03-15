'use client';

import { UploadCloud, FileImage, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface UploadDropzoneProps {
  label: string;
  description?: string;
  onUpload?: (files: File[]) => void;
  maxFiles?: number;
}

export function UploadDropzone({ label, description, onUpload, maxFiles = 1 }: UploadDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files).slice(0, maxFiles);
      setFiles(prev => [...prev, ...newFiles].slice(0, maxFiles));
      if (onUpload) onUpload(newFiles);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).slice(0, maxFiles);
      setFiles(prev => [...prev, ...newFiles].slice(0, maxFiles));
      if (onUpload) onUpload(newFiles);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-text-primary">{label}</label>
      {description && <p className="text-xs text-text-muted">{description}</p>}
      
      {files.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {files.map((file, index) => (
            <div key={index} className="relative flex items-center gap-3 rounded-xl border border-white/10 bg-surface p-3 pr-10">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-elevated">
                <FileImage className="h-5 w-5 text-accent-cyan" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-text-primary">{file.name}</p>
                <p className="text-xs text-text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <button
                onClick={() => removeFile(index)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-text-muted hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
          
          {files.length < maxFiles && (
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/20 bg-surface/50 p-4 text-sm font-medium text-text-secondary hover:border-accent-cyan hover:bg-surface transition-all">
              <UploadCloud className="h-4 w-4" />
              Add More
              <input type="file" className="hidden" multiple accept="image/*" onChange={handleFileSelect} />
            </label>
          )}
        </div>
      ) : (
        <label
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 transition-all duration-200",
            isDragging 
              ? "border-accent-cyan bg-accent-cyan/5" 
              : "border-white/10 bg-surface hover:border-white/20 hover:bg-surface-elevated"
          )}
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-elevated">
            <UploadCloud className={cn("h-6 w-6", isDragging ? "text-accent-cyan" : "text-text-muted")} />
          </div>
          <p className="mb-1 text-sm font-medium text-text-primary">
            Click to upload or drag and drop
          </p>
          <p className="text-xs text-text-muted">
            SVG, PNG, JPG or GIF (max. 10MB)
          </p>
          <input type="file" className="hidden" multiple accept="image/*" onChange={handleFileSelect} />
        </label>
      )}
    </div>
  );
}
