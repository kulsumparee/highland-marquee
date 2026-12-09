import Image from "next/image";
import { cn } from "@/lib/utils";

const RATIO = 697 / 658;

/** Official Highland Marquee logo (gold/white artwork, for dark backgrounds). */
export function Logo({ height = 56, className, preload }: { height?: number; className?: string; preload?: boolean }) {
  return (
    <Image
      src="/images/logo.png"
      alt="Highland Marquee"
      width={Math.round(height * RATIO)}
      height={height}
      preload={preload}
      className={cn("h-auto select-none", className)}
      style={{ width: Math.round(height * RATIO) }}
    />
  );
}
