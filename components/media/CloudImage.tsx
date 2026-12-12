"use client";

import { CldImage } from "next-cloudinary";
import { media, cloudName, type MediaKey } from "@/lib/media";
import { cn } from "@/lib/cn";

type Props = {
  /** Key from lib/media.ts … */
  name?: MediaKey;
  /** … or a raw Cloudinary public ID (e.g. from Supabase project records). */
  publicId?: string | null;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * All imagery is delivered from Cloudinary (auto format + auto quality, responsive srcset).
 * Until NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is configured, an on-brand architectural
 * gradient is rendered instead so layouts never break.
 */
export function CloudImage({ name, publicId, alt, sizes = "100vw", priority, className }: Props) {
  const entry = name ? media[name] : undefined;
  const id = publicId || entry?.id;
  const description = alt ?? entry?.alt ?? "";

  if (!cloudName || !id) return <ArchFallback className={className} />;

  return (
    <CldImage
      src={id}
      alt={description}
      fill
      sizes={sizes}
      priority={priority}
      format="auto"
      quality="auto"
      grayscale
      className={cn("object-cover", className)}
    />
  );
}

export function ArchFallback({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("absolute inset-0 overflow-hidden bg-graphite", className)}
      style={{
        backgroundImage: [
          "linear-gradient(115deg, transparent 0%, transparent 46%, rgba(255,255,255,0.16) 50%, transparent 54%)",
          "linear-gradient(160deg, #1c1c1c 0%, #0a0a0a 55%, #000 100%)",
        ].join(","),
      }}
    >
      <div className="grid-bg absolute inset-0 opacity-60" />
    </div>
  );
}
