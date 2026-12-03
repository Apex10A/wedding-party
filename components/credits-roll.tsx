"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Phase = "static" | "waiting" | "rolling" | "done";

const PHASE_STYLES: Record<Phase, string> = {
  // The plain list: what guests get without JavaScript or with reduced motion.
  static: "",
  waiting: "motion-safe:translate-y-(--window)",
  rolling: "motion-safe:animate-credits",
  // Same place the roll ends: the last credit resting in the middle of the window.
  done: "motion-safe:translate-y-[calc(var(--window)-100%)]",
};

/** Film credits that roll through a tall window once it fills most of the screen. */
export function CreditsRoll({ children }: { children: ReactNode }) {
  const windowRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("static");

  useEffect(() => {
    if (!windowRef.current) return;
    // The observer also reports once at the start, which is when the list turns into
    // a window. That is far below the screen, so nobody sees it change.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.6) return setPhase("waiting");
        setPhase("rolling");
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(windowRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        ref={windowRef}
        className={`w-full [--window:80svh] ${
          phase === "static"
            ? ""
            : "motion-safe:h-(--window) motion-safe:overflow-hidden motion-safe:mask-y-from-85%"
        }`}
      >
        <div
          className={`${PHASE_STYLES[phase]} ${phase === "static" ? "" : "motion-safe:pb-[32svh]"}`}
          onAnimationEnd={() => setPhase("done")}
        >
          {children}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPhase(phase === "rolling" ? "done" : "rolling")}
        className="min-h-11 cursor-pointer px-4 font-bold underline underline-offset-4 hover:decoration-4 motion-reduce:hidden"
      >
        {phase === "rolling" ? "Skip" : "Replay"}
      </button>
    </>
  );
}
