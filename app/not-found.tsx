import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Wrong hall" };

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-svh max-w-2xl flex-col items-start justify-center gap-6 px-gutter py-section">
      <h1 className="font-display text-names uppercase">Wrong hall</h1>
      <p className="font-accent text-2xl italic">
        There is a party somewhere, but it isn’t on this page.
      </p>
      <Link
        href="/"
        className="inline-flex min-h-13 items-center bg-ink px-6 font-display text-xl tracking-wider text-yellow uppercase transition-colors hover:bg-green"
      >
        Go to the invitation
      </Link>
    </main>
  );
}
