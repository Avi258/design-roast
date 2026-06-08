"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DropZone } from "@/components/upload/DropZone";
import { ModeSelector } from "@/components/upload/ModeSelector";
import { AnalyzingState } from "@/components/upload/AnalyzingState";
import { DesignType, RoastMode, DESIGN_TYPES } from "@/types";
import { validateImageFile } from "@/lib/utils";
import { RoastResult } from "@/types";

export default function UploadPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [designType, setDesignType] = useState<DesignType>("website");
  const [roastMode, setRoastMode] = useState<RoastMode>("creative-director");
  const [fileError, setFileError] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleFileSelect = useCallback((selectedFile: File, dataUrl: string) => {
    const error = validateImageFile(selectedFile);
    if (error) {
      setFileError(error);
      return;
    }
    setFile(selectedFile);
    setPreview(dataUrl);
    setFileName(selectedFile.name);
    setFileError(null);
  }, []);

  const handleClear = useCallback(() => {
    setFile(null);
    setPreview(null);
    setFileName(null);
    setFileError(null);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      setFileError("Please upload a design file.");
      return;
    }

    setIsAnalyzing(true);
    setSubmitError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("designType", designType);
      formData.append("roastMode", roastMode);

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || `Request failed with status ${response.status}`
        );
      }

      const result: RoastResult = await response.json();

      // Store result in sessionStorage to avoid URL pollution
      sessionStorage.setItem(`roast_${result.id}`, JSON.stringify(result));
      router.push(`/results/${result.id}`);
    } catch (error) {
      setIsAnalyzing(false);
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <>
      {isAnalyzing && <AnalyzingState />}

      <div className="min-h-screen bg-white">
        {/* Header */}
        <nav className="border-b border-zinc-100 px-6 h-14 flex items-center">
          <div className="max-w-3xl mx-auto w-full flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              <ArrowLeft size={14} />
              Back
            </Link>
            <span className="text-sm font-semibold text-zinc-900">
              Design Roast
            </span>
          </div>
        </nav>

        {/* Form */}
        <main className="max-w-3xl mx-auto px-6 py-16">
          <div className="mb-12">
            <h1 className="text-3xl font-bold text-zinc-900 tracking-tight mb-3">
              Upload your design
            </h1>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Drop in your design file and choose how you want it reviewed.
              Your image is analyzed in memory and never stored permanently.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Drop zone */}
            <div>
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-widest block mb-3">
                Design file
              </label>
              <DropZone
                onFileSelect={handleFileSelect}
                onClear={handleClear}
                preview={preview}
                fileName={fileName}
                error={fileError}
              />
            </div>

            {/* Design type */}
            <div>
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-widest block mb-3">
                Design type
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {DESIGN_TYPES.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setDesignType(type.value)}
                    className={`py-2 px-2 text-xs font-medium rounded-lg transition-all ${
                      designType === type.value
                        ? "bg-zinc-900 text-white"
                        : "bg-zinc-50 text-zinc-600 border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-100"
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Critique mode */}
            <div>
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-widest block mb-3">
                Critique mode
              </label>
              <ModeSelector value={roastMode} onChange={setRoastMode} />
            </div>

            {/* Submit error */}
            {submitError && (
              <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                <p className="text-sm text-red-600">{submitError}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={!file || isAnalyzing}
              className="w-full bg-zinc-900 text-white py-4 rounded-xl text-sm font-semibold hover:bg-zinc-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? "Analyzing…" : "Roast My Design"}
            </button>

            <p className="text-center text-xs text-zinc-400">
              Analysis takes 20–40 seconds · Images are never stored permanently
            </p>
          </form>
        </main>
      </div>
    </>
  );
}
