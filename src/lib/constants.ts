export const BUSINESS = {
  name: "Cityphon Electronics",
  shortName: "City Phone",
  tagline: "Your Trusted Phone Repair & Electronics Shop in the Bronx",
  taglineArabic: "صيانة وإكسسوارات",
  subtitle:
    "Expert repairs, bill payments, premium accessories, and more — serving the Bronx community.",
  phone: "(347) 790-0100",
  phoneRaw: "+13477900100",
  address: {
    street: "1737 Victor Street",
    city: "Bronx",
    state: "NY",
    zip: "10462",
    full: "1737 Victor Street, Bronx, NY 10462",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=1737+Victor+Street+Bronx+NY+10462",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3017.8!2d-73.862!3d40.839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDUwJzIwLjIiTiA3M8KwNTEnNDMuMiJX!5e0!3m2!1sen!2sus!4v1",
  hours: [
    { days: "Monday – Saturday", time: "10:00 AM – 8:00 PM" },
    { days: "Sunday", time: "11:00 AM – 6:00 PM" },
  ],
} as const;

export const NAV_ITEMS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
] as const;

export const SERVICES = [
  {
    title: "Cell Phone Repair",
    description:
      "Screen replacements, battery swaps, water damage recovery, and software fixes. Fast turnaround on all major brands.",
    icon: "repair" as const,
  },
  {
    title: "Bill Payments",
    description:
      "Pay your phone bills, utilities, and more — quick, reliable, and hassle-free. Walk in anytime.",
    icon: "bills" as const,
  },
  {
    title: "Phone Accessories",
    description:
      "Chargers, headphones, phone cases, screen protectors, cables, and more. Top brands at great prices.",
    icon: "accessories" as const,
  },
  {
    title: "Gift Shop",
    description:
      "Unique gifts, gadgets, and electronics for every occasion. Find the perfect present.",
    icon: "gifts" as const,
  },
] as const;

export const TRUST_BADGES = [
  { label: "Fast Repairs", icon: "clock" },
  { label: "Fair Prices", icon: "dollar" },
  { label: "Bilingual Service", icon: "globe" },
  { label: "Walk-ins Welcome", icon: "door" },
] as const;
