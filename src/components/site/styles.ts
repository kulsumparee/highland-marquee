const base =
  "inline-flex items-center justify-center gap-2.5 px-7 h-12 text-[0.72rem] font-semibold tracking-[0.22em] uppercase transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink [&_svg]:size-4 [&_svg]:shrink-0";

export const btn = {
  gold: `${base} bg-gold text-ink hover:bg-gold-light`,
  outlineLight: `${base} border border-ivory/40 text-ivory hover:border-gold hover:text-gold`,
  outlineDark: `${base} border border-ink/25 text-ink hover:border-gold-deep hover:text-gold-deep`,
  ink: `${base} bg-ink text-ivory hover:bg-ink-soft`,
};

export const container = "mx-auto w-full max-w-7xl px-5 sm:px-8";
