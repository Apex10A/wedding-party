"use client";

import { useState } from "react";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      // Some in-app browsers block the clipboard.
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="cursor-pointer border-2 border-current px-6 py-3 font-bold underline-offset-4 hover:underline"
      >
        {label}
      </button>
      <p role="status" className="min-h-6">
        {status === "copied" && "Copied"}
        {status === "failed" && "Couldn’t copy. Press and hold the number instead."}
      </p>
    </>
  );
}
