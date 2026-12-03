"use client";

import { useState } from "react";
import type { Song } from "@/lib/site-schema";

/**
 * YouTube's player loads only after a guest picks a song, because it costs far more
 * data than this whole page. It is then left exactly as YouTube ships it: their terms
 * forbid overlays and restyling, and require at least 200x200px and a Referer header.
 * It never autoplays; the guest presses play.
 */
export function Playlist({ songs }: { songs: Song[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <ul className="w-full divide-y-2 divide-primary/25 border-y-2 border-primary/25 text-left">
      {songs.map((song) => {
        const isOpen = song.youtubeId === openId;
        return (
          <li key={song.youtubeId}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : song.youtubeId)}
              className="flex w-full cursor-pointer items-center gap-4 py-3 text-left"
            >
              <span className="grow">
                <span className="block text-xl font-bold">{song.title}</span>
                <span className="block">{song.artist}</span>
              </span>
              <span className="underline underline-offset-4">{isOpen ? "Close" : "Listen"}</span>
            </button>
            {isOpen && (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${song.youtubeId}?playsinline=1`}
                title={`${song.title} by ${song.artist}, YouTube player`}
                allow="encrypted-media; fullscreen; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                className="mb-4 aspect-video min-h-[200px] w-full"
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}
