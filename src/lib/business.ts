export const business = {
  name: "Highland Marquee",
  owner: "Javed Nasir",
  tagline: "Moroccan-inspired wedding marquee at Garrison Golf & Country Club, Lahore",
  phoneMobile: "+92 321 8481127",
  phoneMobileRaw: "+923218481127",
  phoneLandline: "+92 42 36611116",
  phoneLandlineRaw: "+924236611116",
  whatsapp: "923218481127",
  address:
    "Hall No. 17, Garrison Golf & Country Club, behind Allama Iqbal International Airport, near Pakistan Army Museum, Saddar, Lahore",
  coords: { lat: 31.536737, lng: 74.392822 },
  hours: "Open daily, 11:00 AM – 10:00 PM",
  rating: 4.4,
  reviewCount: "800+",
  social: {
    instagram: "https://www.instagram.com/highland_marquee/",
    facebook: "https://www.facebook.com/profile.php?id=100089485963741",
    tiktok: "https://www.tiktok.com/@highlandmarquee0",
  },
} as const;

export const mapsEmbedUrl = `https://www.google.com/maps?q=${business.coords.lat},${business.coords.lng}&z=16&output=embed`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${business.coords.lat},${business.coords.lng}`;

export function whatsappLink(message: string) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsappMessage =
  "Assalam o Alaikum! I found Highland Marquee online and would like to check availability for my event.";

export const spaces = [
  {
    id: "main",
    name: "Main Marquee",
    min: 150,
    max: 800,
    bestFor: "Barat, Walima & large receptions",
    description:
      "The grand hall behind the Moroccan facade, with a full stage, bridal entry and room for up to 800 seated guests.",
  },
  {
    id: "basement",
    name: "The Basement",
    min: 20,
    max: 100,
    bestFor: "Nikkah, Mehndi & engagements",
    description:
      "A private, self-contained hall for close family functions that still deserve a proper stage and full catering.",
  },
  {
    id: "maisonette",
    name: "The Maisonette",
    min: 10,
    max: 70,
    bestFor: "Intimate dinners, birthdays & corporate",
    description:
      "Our most intimate space for small gatherings, family dinners and business events with the same in-house kitchen.",
  },
] as const;

export type Space = (typeof spaces)[number];

export function suggestSpace(guests: number): Space {
  if (guests > 100) return spaces[0];
  if (guests > 70) return spaces[1];
  return spaces[2];
}

export const menuTiers = [
  { id: "classic", name: "Classic menu", perHead: 3000, note: "Our entry menu" },
  { id: "signature", name: "Signature menu", perHead: 3750, note: "Our mid-range menu" },
  { id: "royal", name: "Royal menu", perHead: 4500, note: "Our fullest spread" },
] as const;

export const decorOptions = [
  { id: "none", name: "Decor not needed / decide later", price: 0 },
  { id: "half", name: "Basic decor – half hall", price: 100000 },
  { id: "full", name: "Basic decor – full hall", price: 150000 },
] as const;

export const eventTypes = [
  "Barat",
  "Walima",
  "Mehndi",
  "Nikkah",
  "Engagement",
  "Birthday / family dinner",
  "Corporate event",
  "Other",
] as const;

export const reviews = [
  {
    name: "Sana Afroz",
    text: "The decor was absolutely stunning, every detail thoughtfully designed. The food was another highlight — our guests are still talking about how amazing everything tasted. They made the entire process stress-free.",
  },
  {
    name: "Ayema Tahir",
    text: "Alhamdulillah, my nikkah day felt like a dream. The setup was elegant, well-organised and perfectly matched the intimate vibe we wanted. The decor was far beyond my expectations.",
  },
  {
    name: "Asad Iftikhar",
    text: "One of the finest venues — elegant ambience, delicious food and a setup that exceeded expectations. What makes it even better is that it's one of the most economical options without compromising on quality.",
  },
  {
    name: "Daniyal Saleem",
    text: "The staff went above and beyond, the food was delicious and plentiful, and the service was impeccable. Spacious parking and a beautiful interior and exterior. Highly recommended for any event.",
  },
] as const;

export function formatPKR(amount: number) {
  return `PKR ${Math.round(amount).toLocaleString("en-PK")}`;
}
