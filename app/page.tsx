import Link from "next/link";
import { getSite } from "@/lib/site";

/** PLACEHOLDER: step 2 replaces this with the hero and event chapters. */
export default async function Home() {
  const site = await getSite();

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-primary px-gutter py-section text-center text-paper">
      <p lang="yo" className="text-xl">
        Ẹ kú àbọ̀
      </p>
      <h1 className="font-script text-6xl leading-tight text-gold">{site.coupleNames}</h1>
      <p>Placeholder page. The invitation itself is not built yet.</p>
      <Link href="/style-guide" className="py-3 underline underline-offset-4">
        View the style guide
      </Link>
    </main>
  );
}
