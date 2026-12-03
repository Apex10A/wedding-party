"use client";

import { useRef, useState } from "react";
import type { SpotifyController } from "@/lib/spotify";
import { SpotifyDock } from "./spotify-dock";

/**
 * Round play button for the hero. The first tap loads Spotify's player, so guests who
 * don't want music spend no data on it. The record spins only while Spotify reports
 * that it is really playing, including when guests use the player's own buttons.
 */
export function VinylSticker({ playlistUrl }: { playlistUrl: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const controllerRef = useRef<SpotifyController | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function close() {
    setIsOpen(false);
    // Without this, keyboard users would be sent back to the top of the page.
    buttonRef.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={isPlaying ? "Pause our playlist" : "Press play, our playlist"}
        onClick={() => (isOpen ? controllerRef.current?.togglePlay() : setIsOpen(true))}
        className="relative size-28 shrink-0 -rotate-6 cursor-pointer touch-manipulation rounded-full bg-ink transition-transform hover:scale-105 active:scale-95"
      >
        <svg
          viewBox="0 0 112 112"
          aria-hidden="true"
          className="size-full motion-safe:animate-vinyl"
          // Paused, not removed, so the record stops where it is instead of jumping back.
          style={{ animationPlayState: isPlaying ? "running" : "paused" }}
        >
          <g className="fill-none stroke-yellow/60">
            <circle cx="56" cy="56" r="53" />
            <circle cx="56" cy="56" r="33" />
            <circle cx="56" cy="56" r="28" strokeDasharray="60 16" />
          </g>
          <path id="vinyl-text" d="M56 56m-39 0a39 39 0 1 1 78 0a39 39 0 1 1-78 0" fill="none" />
          <text className="fill-yellow font-display text-[13px] uppercase">
            <textPath href="#vinyl-text" textLength="240">
              Press play ★ Our playlist ★
            </textPath>
          </text>
          <circle cx="56" cy="56" r="22" className="fill-tomato" />
        </svg>
        {/* Outside the spinning record, so the symbol stays upright. */}
        <svg viewBox="0 0 24 24" aria-hidden="true" className="absolute inset-0 m-auto size-7 fill-cream">
          <path d={isPlaying ? "M6 5h4v14H6zM14 5h4v14h-4z" : "M8 5v14l11-7z"} />
        </svg>
      </button>
      {isOpen && (
        <SpotifyDock
          playlistUrl={playlistUrl}
          controllerRef={controllerRef}
          onPlayingChange={setIsPlaying}
          onClose={close}
        />
      )}
    </>
  );
}
