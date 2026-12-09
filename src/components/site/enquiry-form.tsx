"use client";

import { useState } from "react";
import { CheckCircle2Icon, PhoneIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { FieldSelect } from "@/components/site/field-select";
import { business, eventTypes, whatsappLink } from "@/lib/business";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  phone: string;
  event: string;
  date: string;
  guests: string;
  slot: string;
  notes: string;
};

const empty: FormState = { name: "", phone: "", event: "", date: "", guests: "", slot: "", notes: "" };

const PK_PHONE = /^(\+92|0092|0)?3\d{2}[\s-]?\d{7}$/;

function validate(f: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (f.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!PK_PHONE.test(f.phone.replace(/\s+/g, ""))) errors.phone = "Enter a mobile number like 0300 1234567.";
  if (!f.event) errors.event = "Choose the type of event.";
  const g = Number(f.guests);
  if (!g || g < 10 || g > 800) errors.guests = "We host 10 to 800 guests.";
  return errors;
}

export function EnquiryForm() {
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [sentLink, setSentLink] = useState<string | null>(null);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    const message = [
      "Assalam o Alaikum! New booking enquiry from your website:",
      `• Name: ${form.name.trim()}`,
      `• Phone: ${form.phone.trim()}`,
      `• Event: ${form.event}`,
      `• Date: ${form.date || "Flexible"}`,
      `• Guests: ${form.guests}`,
      `• Slot: ${form.slot || "Either"}`,
      form.notes.trim() ? `• Notes: ${form.notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const link = whatsappLink(message);
    setSentLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  }

  if (sentLink) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border bg-card p-8 text-center shadow-xl">
        <CheckCircle2Icon className="size-12 text-whatsapp" />
        <h3 className="font-heading text-3xl font-semibold">Your enquiry is ready to send</h3>
        <p className="max-w-sm text-muted-foreground">
          WhatsApp has opened with your details filled in — just press send. Our team replies on
          WhatsApp during opening hours (11 AM – 10 PM).
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <a
            href={sentLink}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "bg-whatsapp text-white hover:bg-whatsapp/90")}
          >
            <WhatsAppIcon className="size-4" /> Open WhatsApp again
          </a>
          <a href={`tel:${business.phoneMobileRaw}`} className={buttonVariants({ variant: "outline", size: "lg" })}>
            <PhoneIcon /> Call instead
          </a>
        </div>
        <button
          type="button"
          className="text-sm text-muted-foreground underline underline-offset-4"
          onClick={() => {
            setSentLink(null);
            setForm(empty);
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-4 rounded-2xl border bg-card p-6 shadow-xl sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" error={errors.name} htmlFor="name">
          <Input
            id="name"
            autoComplete="name"
            placeholder="e.g. Ayesha Khan"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={!!errors.name}
            className="h-11"
          />
        </Field>
        <Field label="Mobile / WhatsApp" error={errors.phone} htmlFor="phone">
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="0300 1234567"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            className="h-11"
          />
        </Field>
        <Field label="Event" error={errors.event} htmlFor="event">
          <FieldSelect
            id="event"
            value={form.event}
            onChange={(v) => set("event", v)}
            placeholder="Select event type"
            options={eventTypes.map((t) => ({ value: t, label: t }))}
          />
        </Field>
        <Field label="Preferred date" htmlFor="date" hint="Optional">
          <Input
            id="date"
            type="date"
            onFocus={(e) => (e.currentTarget.min = new Date().toISOString().slice(0, 10))}
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
            className="h-11"
          />
        </Field>
        <Field label="Expected guests" error={errors.guests} htmlFor="guests-form">
          <Input
            id="guests-form"
            type="number"
            inputMode="numeric"
            min={10}
            max={800}
            placeholder="e.g. 350"
            value={form.guests}
            onChange={(e) => set("guests", e.target.value)}
            aria-invalid={!!errors.guests}
            className="h-11"
          />
        </Field>
        <Field label="Time slot" htmlFor="slot" hint="Optional">
          <FieldSelect
            id="slot"
            value={form.slot}
            onChange={(v) => set("slot", v)}
            placeholder="Lunch or dinner"
            options={[
              { value: "Lunch (1–4 PM)", label: "Lunch (1–4 PM)" },
              { value: "Dinner (7–10 PM)", label: "Dinner (7–10 PM)" },
            ]}
          />
        </Field>
      </div>
      <Field label="Anything else?" htmlFor="notes" hint="Optional">
        <Textarea
          id="notes"
          placeholder="Theme, menu preferences, decor ideas, a second date option…"
          value={form.notes}
          onChange={(e) => set("notes", e.target.value)}
          rows={3}
        />
      </Field>
      <Button type="submit" size="lg" className="h-12 w-full bg-whatsapp text-base text-white hover:bg-whatsapp/90">
        <WhatsAppIcon className="size-5" /> Send enquiry on WhatsApp
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        No booking fee to enquire. Your details go only to the Highland Marquee team.
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between">
        <Label htmlFor={htmlFor}>{label}</Label>
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </div>
      {children}
      {error && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
