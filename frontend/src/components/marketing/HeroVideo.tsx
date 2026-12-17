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
        {/* Two symbols over the right end of the video's own dark caption bar (its bottom tenth),
            where the captions never reach (owner, 2026-12-17). */}
        {playing && (
          <div
            className="absolute right-0 bottom-0 flex items-center gap-2xs pr-xs"
            style={{ height: '10%' }}
          >
            <button
              type="button"
              onClick={togglePlay}
              aria-label={paused ? 'Play the video' : 'Pause the video'}
              className={ICON_BUTTON}
            >
              {paused ? <PlayIcon /> : <PauseIcon />}
            </button>
            <button
              type="button"
              onClick={() => setMuted((value) => !value)}
              aria-label={muted ? 'Turn the sound on' : 'Turn the sound off'}
              className={ICON_BUTTON}
            >
              {muted ? <MutedIcon /> : <SoundIcon />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const ICON_BUTTON =
  'inline-flex size-[var(--tap-min)] cursor-pointer items-center justify-center rounded-full bg-transparent text-text-on-dark opacity-85 transition-opacity hover:opacity-100';

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function PauseIcon() {
  return (
    <Icon>
      <path d="M8 5v14M16 5v14" />
    </Icon>
  );
}

function PlayIcon() {
  return (
    <Icon>
      <path d="M7 5l12 7-12 7z" fill="currentColor" />
    </Icon>
  );
}

function MutedIcon() {
  return (
    <Icon>
      <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
      <path d="M17 9l4 6M21 9l-4 6" />
    </Icon>
  );
}

function SoundIcon() {
  return (
    <Icon>
      <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
      <path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12" />
    </Icon>
  );
}
