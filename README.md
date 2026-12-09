# Highland Marquee

A premium one-page website for **Highland Marquee by Javed Nasir**, the Moroccan-style wedding and event venue at Hall No. 17, Garrison Golf & Country Club, Lahore.

It turns the venue's Instagram, Facebook, TikTok and YouTube presence into a site that shows the halls and turns visitors into booking inquiries.

## What's on the page

- Transparent navigation that turns solid on scroll, with a full-screen mobile menu
- Full-screen hero using the venue's own evening entrance photograph
- About, events, services and "why Highland" sections
- A masonry gallery with a lightbox (keyboard, swipe, previous and next)
- A booking form that checks every field, then opens WhatsApp with the inquiry filled in
- Guest reviews quoted from public Google reviews
- Address, both phone numbers, hours, social links and a map

## Where the facts come from

Everything shown — capacities, timings, phone numbers, address and reviews — comes from the venue's own posts or its public Google and wedding-directory listings. There is no public email address, so none is shown. Prices are not published because no current official price list was available. All of it lives in `src/config/site.ts`.

Photographs are the venue's own, taken from its Facebook profile, YouTube channel and Google listing. Several are stills from social videos; replace the files in `public/images/` with the owner's originals (same file names) when they are available. The logo in `public/images/logo.png` is the official mark.

## Run locally

```bash
npm install
npm run dev -- -p 4317
```

Then open http://localhost:4317.

```bash
npm run build
npm run lint
```

## Stack

Next.js (App Router), TypeScript, Tailwind CSS v4, shadcn/ui and Motion. Inquiries go straight to the venue's WhatsApp. Nothing is stored on the site.
