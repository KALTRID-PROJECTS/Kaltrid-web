import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Renders the APPROVED Kaltrid artwork only.
 * Files in /public/brand are produced by scripts/prepare-logo.mjs from the master logo
 * (background removed, recoloured to pure black/white, cropped — geometry unchanged).
 */
type Tone = "white" | "black";

const DIM = {
  mark: { w: 469, h: 381 },
  wordmark: { w: 725, h: 159 },
  logo: { w: 725, h: 701 },
};

export function LogoMark({ tone = "white", className, priority }: { tone?: Tone; className?: string; priority?: boolean }) {
  return (
    <Image
      src={`/brand/kaltrid-mark-${tone}.png`}
      alt=""
      width={DIM.mark.w}
      height={DIM.mark.h}
      priority={priority}
      unoptimized
      className={cn("h-auto select-none", className)}
      draggable={false}
    />
  );
}

/** Horizontal lockup for navigation: approved K mark + approved wordmark, side by side. */
export function LogoLockup({ tone = "white", className, priority }: { tone?: Tone; className?: string; priority?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="sr-only">Kaltrid Technologies</span>
      <LogoMark tone={tone} priority={priority} className="w-[30px] sm:w-[34px]" />
      <Image
        src={`/brand/kaltrid-wordmark-${tone}.png`}
        alt=""
        width={DIM.wordmark.w}
        height={DIM.wordmark.h}
        priority={priority}
        unoptimized
        className="h-auto w-[104px] select-none sm:w-[118px]"
        draggable={false}
      />
    </span>
  );
}

/** Full stacked master logo (mark, wordmark, TECHNOLOGIES, Calibrated Flow signature). */
export function LogoFull({ tone = "white", className }: { tone?: Tone; className?: string }) {
  return (
    <Image
      src={`/brand/kaltrid-logo-${tone}.png`}
      alt="Kaltrid Technologies — Calibrated Flow"
      width={DIM.logo.w}
      height={DIM.logo.h}
      unoptimized
      className={cn("h-auto select-none", className)}
      draggable={false}
    />
  );
}
