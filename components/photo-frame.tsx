import Image from "next/image";
import type { Photo } from "@/lib/site-schema";
import { PhotoPlaceholder } from "./photo-placeholder";

/** The hero photo, taped to the poster. Without one, it marks where the photo goes. */
export function PhotoFrame({ photo }: { photo: Photo | null }) {
  return (
    <div className="relative w-full max-w-md rotate-2 border-2 border-ink bg-cream p-3 shadow-poster">
      <span
        aria-hidden="true"
        className="absolute -top-4 left-1/2 z-10 h-8 w-28 -translate-x-1/2 -rotate-3 border-x-2 border-dashed border-ink/30 bg-cream/85"
      />
      {photo ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 480px) 420px, 90vw"
          preload
          className="aspect-4/5 w-full border-2 border-ink object-cover"
        />
      ) : (
        <PhotoPlaceholder className="aspect-4/5 text-title" />
      )}
    </div>
  );
}
