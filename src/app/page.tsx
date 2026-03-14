"use client";

import { useState } from "react";
import { UploadArea } from "@/components/UploadArea";
import { ImageGrid } from "@/components/ImageGrid";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleUploadComplete = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] dark:from-gray-900 dark:via-[#0a0a0a] dark:to-black dark:text-white from-white via-slate-50 to-gray-100 text-foreground p-8 md:p-12 relative transition-colors duration-300">
      <div className="absolute top-4 right-4 md:top-8 md:right-8 z-50">
        <ThemeToggle />
      </div>
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-incredibly-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 via-sky-200 to-indigo-200 animate-gradient-x py-2">
            Image Dashboard
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Upload, store, and share your images with style. 
            Drag and drop to get started.
          </p>
        </div>

        <UploadArea onUploadComplete={handleUploadComplete} />
        
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-2xl font-semibold tracking-tight">Recent Uploads</h2>
            <span className="text-xs text-muted-foreground bg-white/5 px-2 py-1 rounded-full border border-white/5">
              Live Updates
            </span>
          </div>
          <ImageGrid refreshTrigger={refreshKey} />
        </div>
      </div>
    </main>
  );
}
