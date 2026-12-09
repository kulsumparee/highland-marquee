# Highland Marquee — one-page sales website

A conversion-focused one-pager for **Highland Marquee by Javed Nasir**, a Moroccan-style wedding venue at Hall No. 17, Garrison Golf & Country Club, Lahore. Built as a pitch: the business currently only has Instagram, Facebook and TikTok.

Every section pushes the visitor toward one action: **message the venue on WhatsApp or call**.

## What's on the page

- **Hero** with Google rating, headline offer (10–800 guests, catering from PKR 3,000/head) and a WhatsApp "check my date" button
- **Quick facts** bar: capacity, price, in-house kitchen, free parking
- **Three halls** (Main Marquee, Basement, Maisonette) each with its own pre-filled WhatsApp enquiry
- **Gallery** using the venue's own photos, linking to Instagram
- **Instant estimate**: guests × menu range + decor, with the 25% advance, sent to WhatsApp in one tap
- **Booking steps**, **Google reviews**, **enquiry form** (opens WhatsApp with all details filled in), **FAQ** covering policies, **map and directions**
- Sticky header and a mobile bottom bar with Call / WhatsApp / Price

Business facts (numbers, prices, capacities, timings, policies) live in `src/lib/business.ts`. They come from public listings (Shadiyana, BYAH, Google) and should be confirmed with the owner before going live.

## Run locally

```bash
npm install
npm run dev -- -p 4317
```

Then open http://localhost:4317.

```bash
npm run build   # production build
npm run lint
```

## Stack

Next.js (App Router), TypeScript, Tailwind CSS v4, shadcn/ui (Base UI). No backend: enquiries go straight to the venue's WhatsApp. Next steps for a full project could include a CRM or email lead capture, Meta Pixel / Google Analytics conversion tracking, an Urdu version and a full photo gallery.
