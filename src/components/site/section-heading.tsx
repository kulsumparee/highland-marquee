import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";

/** Eight-point Moroccan star, echoing the lattice work on the venue facade. */
export function Ornament({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3 text-gold", className)} aria-hidden="true">
      <span className="h-px w-10 bg-current opacity-60" />
      <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
        <path d="M12 0l2.6 5.7L20.5 3.5l-2.2 5.9L24 12l-5.7 2.6 2.2 5.9-5.9-2.2L12 24l-2.6-5.7-5.9 2.2 2.2-5.9L0 12l5.7-2.6L3.5 3.5l5.9 2.2z" />
      </svg>
      <span className="h-px w-10 bg-current opacity-60" />
    </span>
  );
}

export function Eyebrow({ children, tone = "light" }: { children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <p
      className={cn(
        "text-[0.7rem] font-medium tracking-[0.35em] uppercase",
        tone === "dark" ? "text-gold" : "text-gold-deep"
      )}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "center",
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  tone?: "light" | "dark";
  align?: "center" | "left";
  className?: string;
}) {
  const center = align === "center";
  return (
    <Reveal className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "mt-4 font-heading text-4xl leading-[1.08] font-medium text-balance sm:text-5xl lg:text-[3.5rem]",
          tone === "dark" ? "text-ivory" : "text-ink"
        )}
      >
        {title}
      </h2>
      <Ornament className={cn("mt-6", center && "justify-center")} />
      {intro && (
        <p
          className={cn(
            "mt-6 text-base leading-relaxed text-pretty sm:text-lg",
            tone === "dark" ? "text-ivory/70" : "text-muted-foreground"
          )}
        >
          {intro}
        </p>
      )}
    </Reveal>
  );
}
