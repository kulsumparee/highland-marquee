"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckIcon, PhoneIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/site/brand-icons";
import { FieldSelect } from "@/components/site/field-select";
import { btn } from "@/components/site/styles";
import { eventTypes, site, whatsappUrl } from "@/config/site";
import { cn } from "@/lib/utils";

type Fields = {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  date: string;
  guests: string;
  message: string;
};
type Errors = Partial<Record<keyof Fields, string>>;

const initial: Fields = { name: "", phone: "", email: "", eventType: "", date: "", guests: "", message: "" };

const PHONE = /^\+?[0-9][0-9\s-]{8,15}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  const digits = f.phone.replace(/\D/g, "");
  if (!PHONE.test(f.phone.trim()) || digits.length < 10 || digits.length > 13)
    e.phone = "Please enter a valid phone number, e.g. 0300 1234567.";
  if (f.email.trim() && !EMAIL.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (!f.eventType) e.eventType = "Please choose the type of event.";
  if (!f.date) e.date = "Please choose your preferred date.";
  else if (f.date < today()) e.date = "Please choose a date in the future.";
  const g = Number(f.guests);
  if (!f.guests || !Number.isInteger(g) || g < 10 || g > 800)
    e.guests = "Our spaces host 10 to 800 guests.";
  if (f.message.length > 1000) e.message = "Please keep your message under 1,000 characters.";
  return e;
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

export function BookingForm() {
  const [fields, setFields] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [link, setLink] = useState<string | null>(null);

  function update<K extends keyof Fields>(key: K, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`booking-${first}`)?.focus();
      return;
    }
    const lines = [
      "Assalam o Alaikum, I would like to inquire about booking Highland Marquee.",
      "",
      `Name: ${fields.name.trim()}`,
      `Phone: ${fields.phone.trim()}`,
      fields.email.trim() && `Email: ${fields.email.trim()}`,
      `Event: ${fields.eventType}`,
      `Preferred date: ${formatDate(fields.date)}`,
      `Estimated guests: ${fields.guests}`,
      fields.message.trim() && `Message: ${fields.message.trim()}`,
    ].filter((l) => l !== "");
    const url = whatsappUrl(lines.join("\n"));
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {link ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center bg-ivory px-6 py-14 text-center text-ink sm:px-12"
          role="status"
        >
          <span className="grid size-14 place-items-center rounded-full border border-gold text-gold-deep">
            <CheckIcon className="size-6" />
          </span>
          <h3 className="mt-6 font-heading text-3xl">Your inquiry is ready to send</h3>
          <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
            We have opened WhatsApp with your details filled in. Please press <strong>send</strong> in WhatsApp so
            the Highland Marquee team receives your inquiry. Nothing has been sent until you do.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={link} target="_blank" rel="noopener noreferrer" className={btn.gold}>
              <WhatsAppIcon /> Open WhatsApp again
            </a>
            <a href={`tel:${site.phone.tel}`} className={btn.outlineDark}>
              <PhoneIcon /> Call {site.phone.display}
            </a>
          </div>
          <button
            type="button"
            onClick={() => {
              setLink(null);
              setFields(initial);
            }}
            className="mt-6 text-sm text-muted-foreground underline underline-offset-4 hover:text-ink"
          >
            Start a new inquiry
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          noValidate
          onSubmit={submit}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="bg-ivory p-6 text-ink sm:p-10"
          aria-describedby="booking-note"
        >
          <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
            <Field id="name" label="Full Name" error={errors.name} required>
              <Input id="booking-name" autoComplete="name" value={fields.name} onChange={(e) => update("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? "booking-name-error" : undefined} placeholder="e.g. Ayesha Khan" className={inputClass} />
            </Field>
            <Field id="phone" label="Phone Number" error={errors.phone} required>
              <Input id="booking-phone" type="tel" inputMode="tel" autoComplete="tel" value={fields.phone} onChange={(e) => update("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "booking-phone-error" : undefined} placeholder="0300 1234567" className={inputClass} />
            </Field>
            <Field id="email" label="Email Address" error={errors.email} optional>
              <Input id="booking-email" type="email" autoComplete="email" value={fields.email} onChange={(e) => update("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "booking-email-error" : undefined} placeholder="you@example.com" className={inputClass} />
            </Field>
            <Field id="eventType" label="Event Type" error={errors.eventType} required>
              <FieldSelect
                id="booking-eventType"
                value={fields.eventType}
                onChange={(v) => update("eventType", v)}
                placeholder="Select an event"
                options={eventTypes.map((t) => ({ value: t, label: t }))}
                invalid={!!errors.eventType}
              />
            </Field>
            <Field id="date" label="Preferred Event Date" error={errors.date} required>
              <Input id="booking-date" type="date" value={fields.date} onFocus={(e) => (e.currentTarget.min = today())} onChange={(e) => update("date", e.target.value)} aria-invalid={!!errors.date} aria-describedby={errors.date ? "booking-date-error" : undefined} className={inputClass} />
            </Field>
            <Field id="guests" label="Estimated Guest Count" error={errors.guests} required>
              <Input id="booking-guests" type="number" inputMode="numeric" min={10} max={800} value={fields.guests} onChange={(e) => update("guests", e.target.value)} aria-invalid={!!errors.guests} aria-describedby={errors.guests ? "booking-guests-error" : undefined} placeholder="e.g. 350" className={inputClass} />
            </Field>
            <Field id="message" label="Additional Message" error={errors.message} optional className="sm:col-span-2">
              <Textarea id="booking-message" rows={4} value={fields.message} onChange={(e) => update("message", e.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? "booking-message-error" : undefined} placeholder="Lunch or dinner, theme, décor ideas, a second date option…" className={cn(inputClass, "min-h-28 py-3")} />
            </Field>
          </div>

          <button type="submit" className={cn(btn.gold, "mt-8 h-14 w-full text-[0.78rem]")}>
            <WhatsAppIcon /> Submit Booking Inquiry
          </button>
          <p id="booking-note" className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
            Submitting opens WhatsApp with your details ready to send to Highland Marquee ({site.phone.display}). Your
            details are not stored on this website.
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

const inputClass =
  "h-12 rounded-none border-0 border-b border-input bg-transparent px-0 text-base shadow-none focus-visible:border-gold-deep focus-visible:ring-0 aria-invalid:border-destructive aria-invalid:ring-0 md:text-base";

function Field({
  id,
  label,
  error,
  required,
  optional,
  className,
  children,
}: {
  id: keyof Fields;
  label: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <Label htmlFor={`booking-${id}`} className="text-[0.68rem] font-semibold tracking-[0.2em] text-ink/70 uppercase">
        {label}
        {required && <span className="text-maroon" aria-hidden="true">*</span>}
        {optional && <span className="font-normal tracking-normal text-muted-foreground normal-case">(optional)</span>}
      </Label>
      <div className="mt-1">{children}</div>
      {error && (
        <p id={`booking-${id}-error`} className="mt-2 text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
