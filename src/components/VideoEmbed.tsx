"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * A 16:9 video player (e.g. Google Drive /preview). With a poster, the
 * picture is shown first and the player loads only when it is clicked.
 */
export function VideoEmbed({
  src,
  title,
  poster,
  portrait = false,
}: {
  src: string;
  title: string;
  poster?: string;
  /** Phone-style 9:16 video instead of 16:9. */
  portrait?: boolean;
}) {
  const [playing, setPlaying] = useState(!poster);

  return (
    <div
      className={`relative w-full overflow-hidden bg-black ${portrait ? "aspect-[9/16]" : "aspect-video"}`}
    >
      {playing ? (
        <iframe
          src={src}
          title={title}
          allow="autoplay; fullscreen"
          allowFullScreen
          loading="lazy"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`${title} — videonu oynat`}
          className="group absolute inset-0 h-full w-full cursor-pointer"
        >
          <Image
            src={poster!}
            alt={title}
            fill
            sizes="100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute top-1/2 left-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 transition-colors group-hover:bg-black/80">
            <svg viewBox="0 0 24 24" className="ml-1 h-9 w-9 fill-white" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
