"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import VideoModal from "./VideoModal";
import { ItemMultimedia } from "@/data/condiciones";

interface CarouselProps {
  items: ItemMultimedia[];
}

export default function VideoCarousel({ items }: CarouselProps) {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <div className="relative group">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-white border border-gray-200 rounded-full shadow-lg flex items-center justify-center text-[#0F172A] hover:bg-[#3AA6B9] hover:text-white hover:border-[#3AA6B9] transition-all opacity-0 group-hover:opacity-100"
        >
          <ChevronLeft size={20} />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {items.map((item, idx) => (
            <div
              key={idx}
              onClick={() => item.videoUrl && setSelectedVideo(item.videoUrl)}
              className="flex-none w-72 snap-start cursor-pointer group/card"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:border-[#3AA6B9] transition-all duration-300">
                <Image
                  src={item.thumbnail}
                  alt={`Video ${idx + 1}`}
                  fill
                  sizes="288px"
                  className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                  unoptimized={true}
                />
                <div className="absolute inset-0 bg-black/30 group-hover/card:bg-black/20 flex items-center justify-center transition-colors">
                  <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover/card:scale-110">
                    <Play size={20} fill="#3AA6B9" className="text-[#3AA6B9] ml-0.5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-white border border-gray-200 rounded-full shadow-lg flex items-center justify-center text-[#0F172A] hover:bg-[#3AA6B9] hover:text-white hover:border-[#3AA6B9] transition-all opacity-0 group-hover:opacity-100"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <VideoModal
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
        videoUrl={selectedVideo || ""}
      />
    </>
  );
}
