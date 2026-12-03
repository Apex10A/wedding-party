"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { loadSpotifyApi, playlistUri, type SpotifyController } from "@/lib/spotify";

const PLAYER_HEIGHT = 80;

type Props = {
  playlistUrl: string;
  /** Filled in once the player is ready, so the sticker can control it. */
  controllerRef: RefObject<SpotifyController | null>;
  onPlayingChange: (isPlaying: boolean) => void;
  onClose: () => void;
};

/**
 * Spotify's own player, docked to the bottom of the screen. It is always visible
 * while music plays and nothing is drawn over it, as Spotify's terms require.
 * globals.css adds room below the page while the dock is open.
 */
export function SpotifyDock({ playlistUrl, controllerRef, onPlayingChange, onClose }: Props) {
  const slotRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    let closed = false;
    let controller: SpotifyController | undefined;
    // Spotify swaps this element for its iframe, so it must not be one React manages.
    const target = document.createElement("div");
    slotRef.current?.append(target);

    loadSpotifyApi().then(
      (api) => {
        if (closed) return;
        const options = { uri: playlistUri(playlistUrl), width: "100%", height: PLAYER_HEIGHT };
        api.createController(target, options, (created) => {
          controller = created;
          if (closed) return created.destroy();
          created.addListener("playback_update", ({ data }) => onPlayingChange(!data.isPaused));
          created.addListener("ready", () => {
            if (closed) return;
            setStatus("ready");
            controllerRef.current = created;
            // The guest has just tapped the sticker, so this is not autoplay. A browser
            // may still refuse it. Then the sticker stays still and a second tap plays.
            created.play();
          });
        });
      },
      () => !closed && setStatus("failed"),
    );

    return () => {
      closed = true;
      controllerRef.current = null;
      controller?.destroy();
      target.remove();
      onPlayingChange(false);
    };
  }, [playlistUrl, controllerRef, onPlayingChange]);

  return (
    <div
      id="music-dock"
      role="region"
      aria-label="Music player"
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-yellow bg-ink px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-cream"
    >
      {/* Sits on top of the bar, not on the player. */}
      <button
        type="button"
        onClick={onClose}
        className="absolute right-2 bottom-full min-h-11 cursor-pointer border-2 border-b-0 border-yellow bg-ink px-4 font-bold text-yellow"
      >
        Close player
      </button>
      {/* The message goes as soon as Spotify is ready, so it never sits on the player. */}
      <p role="status" className="px-3 text-center empty:hidden">
        {status === "loading" && "Loading Spotify. This can take a few seconds."}
        {status === "failed" && (
          <>
            Spotify didn’t load.{" "}
            <a href={playlistUrl} target="_blank" rel="noopener noreferrer" className="underline">
              Open the playlist in Spotify
            </a>
          </>
        )}
      </p>
      <div
        ref={slotRef}
        className="mx-auto max-w-2xl"
        style={{ height: status === "failed" ? 0 : PLAYER_HEIGHT }}
      />
    </div>
  );
}
