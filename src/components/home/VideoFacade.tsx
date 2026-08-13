"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Video facade: zero-cost poster until clicked, then a real <video> element.
 * The poster is the permanent graceful state — no autoplay, no third-party
 * embed, nothing loads until a person asks for it.
 */
export function VideoFacade({
  src,
  poster,
  label,
  className,
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-line bg-forest-900",
        className,
      )}
    >
      {playing ? (
        // eslint-disable-next-line jsx-a11y/media-has-caption -- brand motion piece with on-screen text, no spoken audio
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          className="aspect-video w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group relative block aspect-video w-full text-left"
          aria-label={`Play video: ${label}`}
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(min-width: 1024px) 60rem, 92vw"
            className="object-cover opacity-95 transition-opacity group-hover:opacity-100"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="inline-flex size-20 items-center justify-center rounded-full bg-paper-raised/95 text-brand-ink shadow-xl transition-transform duration-300 group-hover:scale-105">
              <Play className="ml-1 size-8 fill-current" aria-hidden />
            </span>
          </span>
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-900/80 to-transparent px-6 pb-5 pt-14">
            <span className="font-display text-lg tracking-tight text-white">
              {label}
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
