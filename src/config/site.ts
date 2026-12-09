/**
 * Business details shown on the site.
 *
 * Every value here was taken from Highland Marquee's own posts (Instagram,
 * Facebook, TikTok, YouTube) or its public Google Maps / wedding-directory
 * listings. A value set to `null` is unknown: the UI hides it until the
 * owner supplies it. Do not fill these in with guesses.
 */
export const site = {
  name: "Highland Marquee",
  owner: "Javed Nasir",
  description:
    "A newly built wedding and event venue with contemporary Moroccan architecture at Garrison Golf & Country Club, Lahore.",

  /** Booking mobile published in the venue's Instagram and Eid posts. */
  phone: { display: "+92 321 8481127", tel: "+923218481127" },
  /** Venue landline from its Google Maps listing. */
  landline: { display: "+92 42 36611116", tel: "+924236611116" },
  /**
   * WhatsApp target for inquiries (international format, digits only).
   * Uses the official booking mobile; confirm with the owner that it is on WhatsApp.
   */
  whatsapp: "923218481127",
  /** PLACEHOLDER: no public email found. Set it to show email everywhere. */
  email: null as string | null,

  address: {
    line1: "Hall No. 17, Garrison Golf & Country Club",
    line2: "New Airport Road, Lahore Cantt, Lahore",
    landmark: "Behind Allama Iqbal International Airport, near the Pakistan Army Museum",
  },
  coords: { lat: 31.536737, lng: 74.392822 },
  hours: "Open daily, 11:00 AM – 10:00 PM",
  functionTimings: [
    { label: "Lunch", time: "1:00 – 4:00 PM" },
    { label: "Dinner", time: "7:00 – 10:00 PM" },
  ],

  google: {
    rating: 4.4,
    reviewCount: "800+",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=HighLand+Marquee+%2317+Garrison+Golf+%26+Country+Club+Lahore",
  },

  social: {
    instagram: { url: "https://www.instagram.com/highland_marquee/", handle: "@highland_marquee" },
    facebook: { url: "https://www.facebook.com/profile.php?id=100089485963741", handle: "Highland Marquee" },
    tiktok: { url: "https://www.tiktok.com/@highlandmarquee0", handle: "@highlandmarquee0" },
    youtube: {
      url: "https://www.youtube.com/channel/UCE89BVwmlq6vrFhH6dYqqhA",
      handle: "Highland Marquee Garrison Lahore",
    },
  },
} as const;

export const mapsEmbedUrl = `https://www.google.com/maps?q=${site.coords.lat},${site.coords.lng}&z=16&output=embed`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.coords.lat},${site.coords.lng}`;

export function whatsappUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#events", label: "Events" },
  { href: "#gallery", label: "Gallery" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
] as const;

/** Halls and capacities as published in the venue's Shadiyana.pk listing. */
export const spaces = [
  { name: "Main Marquee", guests: "150 – 800 guests" },
  { name: "The Basement", guests: "20 – 100 guests" },
  { name: "The Maisonette", guests: "10 – 70 guests" },
] as const;

export const eventTypes = [
  "Barat / Wedding",
  "Walima Reception",
  "Nikkah",
  "Mehndi",
  "Engagement",
  "Private gathering",
  "Other",
] as const;
