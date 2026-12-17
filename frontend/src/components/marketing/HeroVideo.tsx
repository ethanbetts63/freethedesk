'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

type HeroVideoProps = {
  /** The video: muted to autoplay, so its sound waits for the sound button. */
  src: string;
  /** A still of the video's opening, shown first; the page's largest picture, so it loads at once. */
  poster: string;
  /** The video's time the still was taken at: playback starts there, so the swap does not jump. */
  posterAt: number;
  alt: string;
  width: number;
  height: number;
};

/**
 * The hero's video (owner, 2026-12-17). The still is all the first load fetches; the video only
 * starts downloading once the page has finished loading, plays muted from the still's moment, and
 * fades in over it once it is playing. With reduced motion asked for, it stays on the still.
 */
export function HeroVideo({ src, poster, posterAt, alt, width, height }: HeroVideoProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);

  /* A click on the video pauses it or plays it again (owner, 2026-12-17); the Pause button under
     it does the same from the keyboard. */
  const togglePlay = () => {
    const element = video.current;
    if (!element || !playing) return;
    if (element.paused) element.play().catch(() => {});
    else element.pause();
  };

  useEffect(() => {
    const element = video.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = () => {
      element.src = src;
      element.currentTime = posterAt;
      element.play().catch(() => {});
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, [src, posterAt]);

  return (
    <div>
      {/* The hero passes clicks through to its network field; the video takes its own. */}
      <div className="pointer-events-auto relative overflow-hidden rounded-xl border border-border-default bg-surface-page shadow-l">
        <Image
          src={poster}
          alt={alt}
          width={width}
          height={height}
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="block h-auto w-full"
        />
        <video
          ref={video}
          muted={muted}
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          onPlaying={() => {
            setPlaying(true);
            setPaused(false);
          }}
          onPause={() => setPaused(true)}
          onClick={togglePlay}
          className={`absolute inset-0 h-full w-full cursor-pointer object-cover transition-opacity duration-500 ${
            playing ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
      {/* Under the video, not on it: on it, it covered the video's own titles. */}
      <div className="mt-s flex min-h-[var(--tap-min)] justify-end gap-xl">
        {playing && (
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex min-h-[var(--tap-min)] cursor-pointer items-center gap-xs border-b border-text-primary bg-transparent text-body-sm font-heavy text-text-primary"
          >
            {paused ? 'Play' : 'Pause'} <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
          </button>
        )}
        {playing && (
          <button
            type="button"
            onClick={() => setMuted((value) => !value)}
            className="inline-flex min-h-[var(--tap-min)] cursor-pointer items-center gap-xs border-b border-text-primary bg-transparent text-body-sm font-heavy text-text-primary"
          >
            {muted ? 'Play with sound' : 'Mute'} <span aria-hidden="true">{muted ? '♪' : '×'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
