"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Rolls the credits once, when guests reach them. The finished state is the plain
 * list, so nothing is lost without JavaScript or with reduced motion.
 */
export function CreditsRoll({ children }: { children: ReactNode }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [isRolling, setIsRolling] = useState(false);

  useEffect(() => {
    if (!boxRef.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsRolling(true);
      observer.disconnect();
    });
    observer.observe(boxRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={boxRef} className="w-full overflow-hidden">
        <div
          className={isRolling ? "motion-safe:animate-credits" : ""}
          onAnimationEnd={() => setIsRolling(false)}
        >
          {children}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setIsRolling(!isRolling)}
        className="min-h-11 cursor-pointer font-bold underline underline-offset-4 hover:decoration-4 motion-reduce:hidden"
      >
        {isRolling ? "Skip to the end" : "Roll the credits again"}
      </button>
    </>
  );
}
