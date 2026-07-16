export const site = {
  name: "Feral 2 Fresh",
  shortName: "Feral 2 Fresh",
  // TODO: real phone number needed — no number was provided; Facebook page
  // (facebook.com/61578568029142) could not be scraped (JS-rendered, blocked
  // this fetch). Placeholder below — replace before this goes live to real leads.
  phone: "(806) 555-0100",
  phoneHref: "tel:+18065550100",
  email: "info@feral2fresh.com", // placeholder — confirm with client
  address: "Amarillo, TX", // mobile cleaning service, no storefront
  mapsHref: "https://maps.google.com/?q=Amarillo,+TX",
  hours: "Call ahead to confirm today's hours",
  tagline: "From feral to fresh — deep cleaning for the spaces everyone else gave up on.",
  serving: "Deep cleaning, move-in/move-out & recurring maintenance cleaning across Amarillo, TX",
  city: "Amarillo",
  region: "the Texas Panhandle", // broader service region, used in narrative copy
  license: "", // e.g. "Lic. #1043718" — leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Feral to Fresh, Guaranteed", // only shown in wordmark mode
  },

  // ── Header red strip ─────────────────────────────────────────────────
  headerTag: "Amarillo's deep-clean & transformation specialists",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "Deep cleaning, move-in/move-out turnarounds, hoarder & extreme cleanups, and recurring maintenance cleaning — Feral 2 Fresh takes on the neglected, messy and forgotten spaces other cleaners won't touch, across Amarillo and the surrounding Texas Panhandle.",
  footerVisitLine: "Mobile service — we come to you",
  footerAreaSuffix: "and surrounding Texas Panhandle communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Ready to go from feral",
  ctaHeadingAccent: "to fresh?",
  ctaSub:
    "Call, text, or send a message with a few photos of the space — we'll give you a straight quote and get it back on the schedule.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "droplets" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to Feral 2 Fresh. What needs a transformation?",
    quick: [
      { key: "deep", label: "🧽 Deep clean / extreme cleanup" },
      { key: "moveinout", label: "📦 Move-in / move-out clean" },
      { key: "recurring", label: "🔁 Recurring maintenance clean" },
      { key: "areas", label: "📍 Service area & hours" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      deep: "Deep clean / extreme cleanup",
      moveinout: "Move-in / move-out clean",
      recurring: "Recurring maintenance clean",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what's the space like and how bad is it — a quick description or a photo helps a lot.",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Feral 2 Fresh | Deep Cleaning & Transformation Cleanups in Amarillo, TX",
      description:
        "Feral 2 Fresh brings neglected, messy and overwhelmed spaces back to life — deep cleaning, move-in/move-out turnarounds, hoarder & extreme cleanups, and recurring maintenance cleaning across Amarillo, TX.",
      keywords: [
        "deep cleaning Amarillo TX",
        "move out cleaning Amarillo",
        "move in cleaning Amarillo TX",
        "hoarder cleanup Amarillo",
        "extreme cleaning service Amarillo",
        "recurring house cleaning Amarillo TX",
        "residential cleaning service Amarillo",
        "cleaning company Texas Panhandle",
      ],
    },
    services: {
      title: "Services | Feral 2 Fresh — Deep Cleaning in Amarillo, TX",
      description:
        "Deep cleaning, move-in/move-out turnarounds, hoarder & extreme cleanups, and recurring maintenance cleaning — Feral 2 Fresh in Amarillo, TX.",
    },
    contact: {
      title: "Contact | Feral 2 Fresh — Amarillo, TX",
      description:
        "Send photos of your space and get a straight quote. Feral 2 Fresh serves Amarillo, TX and the surrounding Texas Panhandle — mobile service, we come to you.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/61578568029142", icon: "facebook" },
  { label: "Google", href: "https://maps.google.com/?q=Amarillo,+TX", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Deep Cleaning",
  "Move-In / Move-Out Cleaning",
  "Hoarder / Extreme Cleanup",
  "Recurring Maintenance Cleaning",
  "Something Else",
];
export const contactFormButtonLabel = "Get My Free Quote";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "Deep Cleaning", icon: "droplets" },
  { label: "Move-In / Move-Out", icon: "wrench" },
  { label: "Extreme Cleanups", icon: "gauge" },
  { label: "Recurring Maintenance", icon: "showerhead" },
];

// "Tired of…" pain points
export const painPoints = [
  "Cleaners who back out the second they see the real mess",
  "A quote that doubles once they're actually inside",
  "A \"deep clean\" that's really just a quick surface wipe",
  "Move-out day arriving and the place still isn't landlord-ready",
  "Years of clutter making a space feel impossible to fix",
  "Booking a cleaner who never shows up on the day",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "We Take On the Tough Ones",
    desc: "Neglected, cluttered, overwhelmed — if a space feels beyond saving, that's exactly the job we want. No judgment, just results.",
  },
  {
    icon: "handshake",
    title: "Upfront Pricing, No Surprises",
    desc: "You'll know the price before we start. What we quote is what you pay, even when the job turns out bigger than expected.",
  },
  {
    icon: "store",
    title: "Real Deep-Clean Method",
    desc: "Baseboards, vents, behind appliances, inside cabinets — we clean the parts a regular tidy-up always skips.",
  },
  {
    icon: "warehouse",
    title: "Local & Reliable",
    desc: "A local Amarillo crew, not a call center. Straight answers, fair prices, and a real person who shows up.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "A full top-to-bottom deep clean, not just the visible surfaces",
  "Upfront pricing before any work begins",
  "Move-in/move-out cleans built to pass a landlord walkthrough",
  "Judgment-free hoarder & extreme cleanup crews",
  "Flexible recurring maintenance plans once you're caught up",
];

// Honest trust strip
export const trustBadges = [
  "Insured Crew",
  "Upfront Pricing",
  "Judgment-Free Service",
  "Flexible Scheduling",
  "Residential & Rentals",
  "Local & Reliable",
];

// What We Do (image cards)
export const services = [
  {
    title: "Deep Cleaning",
    desc: "A true top-to-bottom clean — baseboards, vents, grout, inside appliances and every corner a regular clean skips over.",
    img: "/images/pipes.jpg",
  },
  {
    title: "Move-In / Move-Out Cleaning",
    desc: "Landlord-ready, buyer-ready cleans that cover every cabinet, closet and corner so you get your deposit back or hand over the keys with confidence.",
    img: "/images/fixtures.jpg",
  },
  {
    title: "Hoarder & Extreme Cleanups",
    desc: "Judgment-free, patient, thorough work on spaces that have been neglected for months or years — we bring it back one room at a time.",
    img: "/images/repair-plumber.jpg",
  },
  {
    title: "Recurring Maintenance Cleaning",
    desc: "Weekly, biweekly or monthly visits to keep a home fresh once it's caught up — so it never gets feral again.",
    img: "/images/tools.jpg",
  },
  {
    title: "Kitchen & Bathroom Detail",
    desc: "Degreasing, descaling and disinfecting the two rooms that show neglect the fastest — cabinets, counters, tubs and tile included.",
    img: "/images/fittings.jpg",
  },
  {
    title: "Post-Renovation & One-Time Cleans",
    desc: "Dust, debris and construction grime cleared out so a freshly worked-on space is actually livable again.",
    img: "/images/faucet.jpg",
  },
];

export const reasons = [
  {
    title: "No Space Too Far Gone",
    desc: "We specialize in the neglected, cluttered and overwhelming jobs other cleaners turn down — that's our whole reason for existing.",
  },
  {
    title: "Upfront Pricing on Every Job",
    desc: "You'll know the price before we start. No surprise numbers once we're already inside.",
  },
  {
    title: "Judgment-Free, Every Time",
    desc: "However bad it's gotten, we've seen worse. You'll get respect and a clean space, not a lecture.",
  },
  {
    title: "Local, Not a Franchise Call Center",
    desc: "A real Amarillo crew who answers the phone, shows up on time, and stands behind the work.",
  },
];

export const steps = [
  {
    title: "Call, Text or Message",
    desc: "Tell us what's going on — a few photos of the space help us quote it accurately, no judgment at all.",
  },
  {
    title: "We Quote It Straight",
    desc: "One clear, upfront price based on the real condition of the space — before we ever step inside.",
  },
  {
    title: "We Show Up & Get to Work",
    desc: "Our crew arrives on schedule with everything needed to handle the job, however big it's gotten.",
  },
  {
    title: "Top-to-Bottom Deep Clean",
    desc: "Every room, every corner — baseboards, vents, cabinets, appliances — nothing skipped.",
  },
  {
    title: "Feral to Fresh",
    desc: "You walk back into a space that finally feels like home again — or ready for its next one.",
  },
];

export const testimonials = [
  {
    name: "Marisol T. (placeholder)",
    area: "Amarillo, TX",
    text: "The place had been neglected for over a year and I was embarrassed to even call anyone. Feral 2 Fresh showed up with zero judgment and got it looking better than I imagined possible.",
  },
  {
    name: "Devon K. (placeholder)",
    area: "Canyon, TX",
    text: "Used them for a move-out clean and got my full deposit back. They hit every cabinet and corner the landlord actually checks.",
  },
  {
    name: "Priscilla A. (placeholder)",
    area: "Amarillo, TX",
    text: "Now on their recurring plan and the difference is night and day. Upfront pricing, on time, and the house genuinely feels fresh every visit.",
  },
];

export const areas = [
  "Amarillo",
  "Canyon",
  "Bushland",
  "Panhandle",
  "Claude",
  "Umbarger",
  "Pampa",
  "Dumas",
  "Hereford",
  "Clarendon",
  "Borger",
  "Vega",
];

export const faqs = [
  {
    q: "Do you take on really messy or neglected spaces?",
    a: "Yes — that's our specialty. Deep cleans, hoarder and extreme cleanups are exactly the jobs we want. No judgment, just a plan to get it fresh again.",
  },
  {
    q: "How fast can you get someone out?",
    a: "Most jobs are scheduled within the week. Call or text us what's going on and we'll give you a real timeline, not a runaround.",
  },
  {
    q: "Do you give a price before starting the work?",
    a: "Always. You'll get a clear, upfront price based on the real condition of the space before any cleaning begins — no surprise numbers after we're already inside.",
  },
  {
    q: "Do you do move-in / move-out cleans?",
    a: "Yes — built to pass a landlord walkthrough or get a home buyer-ready. Every cabinet, closet and corner gets covered.",
  },
  {
    q: "Can you set up a recurring cleaning schedule?",
    a: "Absolutely. Once a space is caught up, we offer weekly, biweekly or monthly maintenance visits so it never slides back to feral.",
  },
  {
    q: "Do I need to clean up before you arrive?",
    a: "Not at all. Come as you are — the messier the better, honestly. We handle it from wherever it's starting.",
  },
  {
    q: "Do you serve areas outside Amarillo?",
    a: "Yes, we cover Amarillo and surrounding Texas Panhandle communities. Ask us when you call and we'll confirm we can reach you.",
  },
  {
    q: "Are you insured?",
    a: "Yes, our crew is insured. Call and we're happy to answer any other questions before you book.",
  },
];

export const gallery = [
  { img: "/images/pipes.jpg", title: "Deep cleaning in progress" },
  { img: "/images/fixtures.jpg", title: "Move-in / move-out ready" },
  { img: "/images/repair-plumber.jpg", title: "Extreme cleanup transformation" },
  { img: "/images/tools.jpg", title: "Recurring maintenance visit" },
  { img: "/images/fittings.jpg", title: "Kitchen & bathroom detail" },
  { img: "/images/faucet.jpg", title: "Post-clean finishing touches" },
  { img: "/images/commercial.jpg", title: "Every room, every corner" },
  { img: "/images/home.jpg", title: "Feral to fresh, guaranteed" },
];
