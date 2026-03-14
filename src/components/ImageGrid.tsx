"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ImageCard } from "@/components/ImageCard";
import { Loader2, ImageIcon } from "lucide-react";

interface ImageItem {
  name: string;
  url: string;
  createdAt: string;
}

interface ImageGridProps {
  refreshTrigger: number;
}

export function ImageGrid({ refreshTrigger }: ImageGridProps) {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchImages();
  }, [refreshTrigger]);

  const fetchImages = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/images");
      const data = await res.json();
      if (data.images) {
        setImages(data.images);
      }
    } catch (error) {
      console.error("Failed to fetch images", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading && images.length === 0) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground gap-4">
        <div className="p-4 rounded-full bg-muted/30">
          <ImageIcon className="w-8 h-8 opacity-50" />
        </div>
        <p>No images uploaded yet. Start by dragging one above!</p>
      </div>
    );
  }

  return (
    <motion.div 
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      layout
    >
      <AnimatePresence mode="popLayout">
        {images.map((img) => (
          <ImageCard key={img.name} image={img} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
