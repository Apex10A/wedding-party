"use client";

import { requestSong } from "@/app/actions";
import { RobotTrap } from "./robot-trap";
import { useSendForm } from "./use-send-form";

export function SongRequestForm() {
  const { state, isSending, formProps } = useSendForm(requestSong);

  return (
    <form {...formProps} className="relative w-full overflow-hidden p-1">
      <RobotTrap />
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
          autoComplete="off"
          placeholder="Your party starter"
          className="min-h-12 min-w-0 grow border-2 border-yellow bg-transparent px-3.5 text-base placeholder:text-cream/70"
        />
        <button
          type="submit"
          disabled={isSending}
          className="min-h-12 shrink-0 cursor-pointer bg-yellow px-4.5 font-display text-lg tracking-wider text-ink uppercase transition-colors hover:bg-cream disabled:opacity-60"
        >
          {isSending ? "Sending" : "Send it"}
        </button>
      </div>
      <p role="status" className="mt-3 wrap-break-word empty:mt-0">
        {state.status !== "idle" && !isSending && state.message}
      </p>
    </form>
  );
}
