"use client";

import { motion } from "framer-motion";
import { ExternalLink, Copy, Check } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ImageCardProps {
  image: {
    name: string;
    url: string;
  };
}

export function ImageCard({ image }: ImageCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const fullUrl = window.location.origin + image.url;
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpen = () => {
    const fullUrl = window.location.origin + image.url;
    window.open(fullUrl, "_blank");
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="overflow-hidden group relative bg-black/40 border-white/10 backdrop-blur-sm">
        <div className="aspect-square relative overflow-hidden bg-muted/20">
          <Image
            src={image.url}
            alt={image.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            unoptimized // Since we are using local files
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
            <Button
              variant="secondary"
              size="icon"
              className="rounded-full shadow-lg"
              onClick={handleCopy}
              title="Copy Link"
            >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="rounded-full shadow-lg"
              onClick={handleOpen}
              title="Open in new tab"
            >
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <div className="p-3">
          <p className="text-xs text-muted-foreground truncate font-mono bg-white/5 p-1 rounded px-2">
            {image.name}
          </p>
        </div>
      </Card>
    </motion.div>
  );
}
