"use client";

import { useState } from "react";
import type { Song } from "@/lib/site-schema";
import { playerUrl } from "@/lib/youtube";

/**
 * YouTube's player loads only after a guest asks for it, because it costs far more
 * data than this whole page. It is then left exactly as YouTube ships it: their terms
 * forbid overlays and restyling, and require at least 200x200px and a Referer header.
 * It never autoplays; the guest presses play.
 */
export function Playlist({ songs }: { songs: Song[] }) {
  const [current, setCurrent] = useState<number | null>(null);

  return (
    <div className="w-full">
      {current === null ? (
        <button
          type="button"
          onClick={() => setCurrent(0)}
          className="group flex cursor-pointer items-center gap-3 text-left"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-yellow transition-colors group-hover:bg-cream">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-ink">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span>
            <b className="block">Open our playlist</b>
            Plays from YouTube and uses your data.
          </span>
        </button>
      ) : (
        <>
          <iframe
            key={current}
            src={playerUrl(
              songs.map((song) => song.youtubeId),
              current,
            )}
            title="Our playlist, YouTube player"
            allow="encrypted-media; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            className="aspect-video min-h-50 w-full"
          />
          <p className="mt-2 text-sm">The player can take a few seconds to appear.</p>
        </>
      )}

      <details className="mt-3">
        <summary className="flex min-h-11 w-fit cursor-pointer items-center font-bold underline underline-offset-4">
          See all {songs.length} songs
        </summary>
        <ol className="divide-y-2 divide-cream/25">
          {songs.map((song, index) => (
            <li key={song.youtubeId}>
              <button
                type="button"
                onClick={() => setCurrent(index)}
                className="w-full cursor-pointer py-2.5 text-left hover:text-yellow"
              >
                <b className="block">{song.title}</b>
                {song.artist}
              </button>
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}
