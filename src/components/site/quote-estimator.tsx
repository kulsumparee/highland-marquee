"use client";

import { useMemo, useState } from "react";
import { CalculatorIcon, InfoIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { FieldSelect } from "@/components/site/field-select";
import {
  decorOptions,
  formatPKR,
  menuTiers,
  suggestSpace,
  whatsappLink,
} from "@/lib/business";
import { cn } from "@/lib/utils";

const MIN_GUESTS = 10;
const MAX_GUESTS = 800;

export function QuoteEstimator() {
  const [guests, setGuests] = useState(300);
  const [tierId, setTierId] = useState<string>("signature");
  const [decorId, setDecorId] = useState<string>("full");
  const [slot, setSlot] = useState<"Lunch" | "Dinner">("Dinner");

  const tier = menuTiers.find((t) => t.id === tierId) ?? menuTiers[1];
  const decor = decorOptions.find((d) => d.id === decorId) ?? decorOptions[0];
  const space = suggestSpace(guests);

  const totals = useMemo(() => {
    const food = guests * tier.perHead;
    const total = food + decor.price;
    return { food, total, advance: total * 0.25 };
  }, [guests, tier.perHead, decor.price]);

  const message = [
    "Assalam o Alaikum! I used the estimator on your website:",
    `• Guests: ${guests}`,
    `• Suggested space: ${space.name}`,
    `• Menu: ${tier.name} (${formatPKR(tier.perHead)}/head)`,
    `• Decor: ${decor.name}`,
    `• Slot: ${slot}`,
    `• Estimate: ${formatPKR(totals.total)}`,
    "Please share availability and a final quote.",
  ].join("\n");

  const [guestDraft, setGuestDraft] = useState("300");

  function updateGuests(raw: number) {
    if (Number.isNaN(raw)) return;
    const next = Math.min(MAX_GUESTS, Math.max(MIN_GUESTS, Math.round(raw)));
    setGuests(next);
    setGuestDraft(String(next));
  }

  return (
    <div className="grid overflow-hidden rounded-2xl border bg-card shadow-xl lg:grid-cols-[1.15fr_1fr]">
      <div className="space-y-6 p-6 sm:p-8">
        <div className="flex items-center gap-2 text-sm font-medium text-gold-deep">
          <CalculatorIcon className="size-4" /> Instant estimate
        </div>

        <div className="space-y-3">
          <div className="flex items-end justify-between gap-4">
            <Label htmlFor="guests" className="text-base">
              How many guests?
            </Label>
            <Input
              type="number"
              inputMode="numeric"
              min={MIN_GUESTS}
              max={MAX_GUESTS}
              value={guestDraft}
              onChange={(e) => {
                setGuestDraft(e.target.value);
                const n = e.target.valueAsNumber;
                if (n >= MIN_GUESTS && n <= MAX_GUESTS) setGuests(Math.round(n));
              }}
              onBlur={(e) => updateGuests(e.target.valueAsNumber || guests)}
              className="h-10 w-24 text-right text-base font-semibold"
              aria-label="Number of guests"
            />
          </div>
          <input
            id="guests"
            type="range"
            min={MIN_GUESTS}
            max={MAX_GUESTS}
            step={10}
            value={guests}
            onChange={(e) => updateGuests(e.target.valueAsNumber)}
            className="w-full accent-[var(--gold-deep)]"
          />
          <p className="text-sm text-muted-foreground">
            Best fit: <span className="font-medium text-foreground">{space.name}</span> ({space.min}–
            {space.max} guests)
          </p>
        </div>

        <fieldset className="space-y-3">
          <legend className="mb-3 text-base font-medium">Menu range</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {menuTiers.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTierId(t.id)}
                aria-pressed={t.id === tierId}
                className={cn(
                  "rounded-xl border p-3 text-left transition-all",
                  t.id === tierId
                    ? "border-gold-deep bg-accent ring-2 ring-gold/40"
                    : "hover:border-gold/60"
                )}
              >
                <span className="block text-sm font-semibold">{t.name}</span>
                <span className="block text-sm text-gold-deep">{formatPKR(t.perHead)}/head</span>
                <span className="mt-1 block text-xs text-muted-foreground">{t.note}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-[1.3fr_1fr]">
          <div className="space-y-2">
            <Label htmlFor="decor">Decor</Label>
            <FieldSelect
              id="decor"
              value={decorId}
              onChange={setDecorId}
              options={decorOptions.map((d) => ({
                value: d.id,
                label: d.price ? `${d.name} · ${formatPKR(d.price)}` : d.name,
              }))}
            />
          </div>
          <div className="space-y-2">
            <span className="text-sm font-medium">Time slot</span>
            <div className="grid grid-cols-2 gap-2">
              {(["Lunch", "Dinner"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSlot(s)}
                  aria-pressed={slot === s}
                  className={cn(
                    "h-11 rounded-lg border text-sm transition-all",
                    slot === s ? "border-gold-deep bg-accent font-semibold" : "hover:border-gold/60"
                  )}
                >
                  {s}
                  <span className="block text-[0.7rem] font-normal text-muted-foreground">
                    {s === "Lunch" ? "1 – 4 PM" : "7 – 10 PM"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 bg-primary p-6 text-primary-foreground sm:p-8">
        <div className="space-y-4" aria-live="polite">
          <p className="text-sm uppercase tracking-[0.2em] text-gold">Your estimate</p>
          <p className="font-heading text-5xl font-semibold sm:text-6xl">{formatPKR(totals.total)}</p>
          <dl className="space-y-2 border-t border-white/15 pt-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-primary-foreground/70">
                Catering ({guests} × {formatPKR(tier.perHead)})
              </dt>
              <dd>{formatPKR(totals.food)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-primary-foreground/70">Decor</dt>
              <dd>{decor.price ? formatPKR(decor.price) : "—"}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-white/15 pt-2 font-medium">
              <dt>Advance to lock your date (25%)</dt>
              <dd className="whitespace-nowrap text-gold">{formatPKR(totals.advance)}</dd>
            </div>
          </dl>
        </div>

        <div className="space-y-3">
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 w-full bg-whatsapp text-base text-white hover:bg-whatsapp/90"
            )}
          >
            <WhatsAppIcon className="size-5" /> Send this estimate & check my date
          </a>
          <p className="flex gap-2 text-xs text-primary-foreground/60">
            <InfoIcon className="mt-0.5 size-3.5 shrink-0" />
            Indicative only, based on published per-head and decor rates. Taxes, DJ and premium decor are
            extra. Your final quote is confirmed by our events team.
          </p>
        </div>
      </div>
    </div>
  );
}
