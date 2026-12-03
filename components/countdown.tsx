"use client";

import { useSyncExternalStore } from "react";
import { timeLeft } from "@/lib/dates";

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}
// Whole seconds: React needs the same value back if it asks twice within a tick.
const getNow = () => Math.floor(Date.now() / 1000) * 1000;
// The HTML is prerendered at build time, when "now" is meaningless, so it holds dashes.
const getServerNow = () => null;

export function Countdown({ target }: { target: string }) {
  const now = useSyncExternalStore(subscribe, getNow, getServerNow);
  const left = now === null ? undefined : timeLeft(Date.parse(target), now);

  if (left === null) {
    return <p className="text-2xl font-bold">The day is here. Come and celebrate!</p>;
  }

  return (
    <dl
      role="timer"
      aria-label="Time until the wedding"
      className="grid w-full max-w-sm grid-cols-4 divide-x divide-gold/50 tabular-nums lining-nums"
    >
      {(["days", "hours", "minutes", "seconds"] as const).map((unit) => (
        <div key={unit} className="flex flex-col-reverse">
          <dt className="text-sm">{unit}</dt>
          <dd className="text-3xl font-bold">{left ? left[unit] : "–"}</dd>
        </div>
      ))}
    </dl>
  );
}
