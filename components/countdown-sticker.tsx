"use client";

import { useSyncExternalStore } from "react";
import { countdown, lagosDay } from "@/lib/dates";
import { Sticker } from "./sticker";

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 60_000);
  return () => clearInterval(id);
}
const getToday = () => lagosDay(Date.now());
// The HTML is prerendered at build time, when "today" is meaningless.
const getServerToday = () => null;

export function CountdownSticker({ first, last }: { first: string; last: string }) {
  const today = useSyncExternalStore(subscribe, getToday, getServerToday);
  const { big, small } =
    today === null ? { big: "Save", small: "the date" } : countdown(first, last, today);

  return (
    <Sticker shape="round" colours="bg-tomato text-cream">
      <span className="text-4xl leading-none">{big}</span>{" "}
      <span className="max-w-16 text-sm text-balance leading-tight tracking-widest">{small}</span>
    </Sticker>
  );
}
