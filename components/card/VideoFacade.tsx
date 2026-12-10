"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type VideoFacadeProps = {
  src: string;
  poster: string;
  captions: { src: string; srcLang: string; label: string };
  title: string;
  playLabel: string;
};

export default function VideoFacade({
  src,
  poster,
  captions,
  title,
  playLabel,
}: VideoFacadeProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative aspect-9/16 w-full overflow-hidden rounded-xl bg-muted">
      {isPlaying ? (
        <video
          className="size-full object-cover"
          src={src}
          poster={poster}
          aria-label={title}
          controls
          autoPlay
          playsInline
        >
          <track
            kind="captions"
            src={captions.src}
            srcLang={captions.srcLang}
            label={captions.label}
          />
        </video>
      ) : (
        <>
          <Image
            src={poster}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={playLabel}
            className="absolute inset-0 flex items-center justify-center outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <span className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xs">
              <Play aria-hidden="true" className="size-6" />
            </span>
          </button>
        </>
      )}
    </div>
  );
}
