"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import VideoModal from "./VideoModal";
import { ItemMultimedia } from "@/data/condiciones";

interface GalleryGridProps {
  items: ItemMultimedia[];
}

export default function GalleryGrid({ items }: GalleryGridProps) {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {items.map((item, idx) => (
          <div
            key={idx}
            onClick={() => item.videoUrl && setSelectedVideo(item.videoUrl)}
            className={`group relative aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-md ${
              item.videoUrl ? "cursor-pointer hover:border-emerald-500/50" : ""
            } transition-all duration-300 hover:-translate-y-1`}
          >
            <Image
              src={item.thumbnail}
              alt={`Miniatura ${idx + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              unoptimized={true} // Permite usar URLs externas de WordPress de forma simple
            />
            {item.videoUrl && (
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 flex items-center justify-center transition-colors">
                <div className="w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <Play size={24} fill="white" className="ml-1" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <VideoModal
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
        videoUrl={selectedVideo || ""}
      />
    </>
  );
}
