"use client";

import { useCallback, useState, useRef } from "react";
import { Upload, ImageIcon, X } from "lucide-react";
import { validateImageFile } from "@/lib/utils";
import Image from "next/image";

interface DropZoneProps {
  onFileSelect: (file: File, preview: string) => void;
  onClear: () => void;
  preview: string | null;
  fileName: string | null;
  error: string | null;
}

export function DropZone({
  onFileSelect,
  onClear,
  preview,
  fileName,
  error,
}: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback(
    (file: File) => {
      const validationError = validateImageFile(file);
      if (validationError) return;

      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        onFileSelect(file, dataUrl);
      };
      reader.readAsDataURL(file);
    },
    [onFileSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [processFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) processFile(file);
    },
    [processFile]
  );

  if (preview) {
    return (
      <div className="relative rounded-2xl overflow-hidden bg-zinc-50 border border-zinc-200">
        <div className="relative aspect-video w-full">
          <Image
            src={preview}
            alt="Design preview"
            fill
            className="object-contain p-4"
            sizes="(max-width: 768px) 100vw, 640px"
          />
        </div>
        <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-200 bg-white">
          <div className="flex items-center gap-2">
            <ImageIcon size={14} className="text-zinc-400" />
            <span className="text-xs text-zinc-500 truncate max-w-[200px]">
              {fileName}
            </span>
          </div>
          <button
            onClick={onClear}
            className="flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-700 transition-colors"
            type="button"
          >
            <X size={12} />
            Remove
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => inputRef.current?.click()}
      className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-200 p-16 flex flex-col items-center justify-center gap-4 text-center ${
        isDragging
          ? "border-zinc-400 bg-zinc-50 scale-[1.01]"
          : error
          ? "border-red-200 bg-red-50/50"
          : "border-zinc-200 bg-zinc-50/50 hover:border-zinc-300 hover:bg-zinc-50"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept="image/png,image/jpeg,image/jpg,image/webp"
        onChange={handleInputChange}
        aria-label="Upload design file"
      />

      <div
        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
          isDragging ? "bg-zinc-200" : "bg-zinc-100"
        }`}
      >
        <Upload size={20} className="text-zinc-600" />
      </div>

      <div className="space-y-1">
        <p className="text-sm font-medium text-zinc-900">
          {isDragging ? "Drop to upload" : "Drop your design here"}
        </p>
        <p className="text-xs text-zinc-400">
          PNG, JPG, JPEG, WEBP · Up to 10MB
        </p>
      </div>

      {!isDragging && (
        <button
          type="button"
          className="text-xs font-medium text-zinc-600 border border-zinc-200 px-4 py-2 rounded-full hover:bg-white transition-colors"
          tabIndex={-1}
        >
          Browse files
        </button>
      )}

      {error && (
        <p className="text-xs text-red-500 absolute bottom-4">{error}</p>
      )}
    </div>
  );
}
