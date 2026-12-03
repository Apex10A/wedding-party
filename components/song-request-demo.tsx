"use client";

import { useState } from "react";

/**
 * MOCK: nothing is sent or saved. Step 5 replaces this with a form that inserts
 * into song_requests in Supabase.
 */
export function SongRequestDemo() {
  const [song, setSong] = useState<string | null>(null);

  return (
    <form
      className="mt-2 w-full border-t-2 border-dashed border-cream pt-5"
      onSubmit={(event) => {
        event.preventDefault();
        setSong(String(new FormData(event.currentTarget).get("song")).trim());
        event.currentTarget.reset();
      }}
    >
      <label htmlFor="song" className="text-label font-bold text-yellow uppercase">
        Song and artist
      </label>
      <div className="mt-2 flex gap-2">
        {/* text-base: iPhones zoom the page when an input's text is under 16px. */}
        <input
          id="song"
          name="song"
          required
          maxLength={120}
          pattern=".*\S.*"
          title="Type a song"
          autoComplete="off"
          placeholder="Your party starter"
          className="min-h-12 min-w-0 grow border-2 border-yellow bg-transparent px-3.5 text-base placeholder:text-cream/70"
        />
        <button
          type="submit"
          className="min-h-12 shrink-0 cursor-pointer bg-yellow px-4.5 font-display text-lg tracking-wider text-ink uppercase transition-colors hover:bg-cream"
        >
          Send it
        </button>
      </div>
      <p role="status" className="mt-3 wrap-break-word">
        {song
          ? `“${song}” would go to the couple and the DJ. This is a demo, so it was not sent.`
          : "Demo: requests are not sent yet."}
      </p>
    </form>
  );
}
