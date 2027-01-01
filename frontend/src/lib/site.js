// Shared site / local-SEO constants for Gymshala, Paschim Vihar, Delhi.
// Change SITE_URL in this one place if a custom domain is connected.
export const SITE_URL = "https://gymshala.vn-nawal02.workers.dev";
export const SITE_NAME = "Gymshala";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.webp`;

export const BUSINESS = {
  name: "Gymshala",
  description:
    "Gym in Paschim Vihar, Delhi offering strength training, cardio, yoga, personal training, workout plans and diet plans with certified trainers.",
  telephone: "+91 82878 71015",
  priceRange: "₹₹",
  address: {
    streetAddress: "Shop No. 105, First Floor, DDA Market, Block BG-6",
    addressLocality: "Paschim Vihar, Delhi",
    postalCode: "110063",
    addressCountry: "IN",
  },
  geo: { latitude: 28.663077, longitude: 77.108603 },
  areaServed: ["Paschim Vihar", "Pitampura", "Nangloi", "Janakpuri", "Punjabi Bagh", "Rohini", "Delhi"],
  rating: { ratingValue: "4.5", reviewCount: "35" },
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "Shop No. 105, First Floor, DDA Market, Block BG-6, Paschim Vihar, Delhi 110063"
    ),
};

// Per-route SEO metadata — single source of truth used by the Seo component
// (runtime) and scripts/prerender-meta.mjs (static HTML per route at build).
export const ROUTE_SEO = {
  "/": {
    title: "Best Gym in Paschim Vihar, Delhi | Gymshala",
    description:
      "Gymshala is a gym in Paschim Vihar, Delhi for strength training, cardio, yoga & personal coaching with workout and diet plans. Open Mon–Sat 6 AM–11 PM.",
    keywords:
      "gym in Paschim Vihar, best gym in Paschim Vihar Delhi, gym near me Paschim Vihar, personal trainer Delhi, workout plans, diet plans, Gymshala",
  },
  "/about": {
    title: "About Gymshala | Gym in Paschim Vihar, Delhi",
    description:
      "Gymshala has coached Paschim Vihar, Delhi for 10+ years with certified trainers, honest diet guidance and no supplement pressure. Visit Mon–Sat, 6 AM–11 PM.",
    keywords:
      "about Gymshala Paschim Vihar, gym in Paschim Vihar Delhi, certified trainers Delhi, best gym Paschim Vihar",
  },
  "/programs": {
    title: "Gym Programs in Paschim Vihar, Delhi | Gymshala",
    description:
      "Explore strength training, fat loss, muscle building, yoga, personal training & powerlifting at Gymshala, Paschim Vihar, Delhi. Batches Mon–Sat, 6 AM–11 PM.",
    keywords:
      "gym programs Paschim Vihar, strength training Delhi, fat loss cardio Paschim Vihar, yoga classes Paschim Vihar, personal training Delhi, powerlifting coaching",
  },
  "/training-and-workout": {
    title: "Training & Workout Plans in Paschim Vihar, Delhi | Gymshala",
    description:
      "Free workout plans and diet charts from Gymshala gym, Paschim Vihar, Delhi: beginner, fat-loss, muscle-gain & strength plans with veg and non-veg diets.",
    keywords:
      "workout plan Paschim Vihar, gym diet plan Delhi, personal trainer Paschim Vihar, beginner workout plan, fat loss plan, muscle building diet chart, Gymshala",
  },
  "/gallery": {
    title: "Gym Gallery | Gymshala Gym, Paschim Vihar Delhi",
    description:
      "See inside Gymshala gym, Paschim Vihar, Delhi — training floor, cardio zone, equipment, transformations, yoga classes and workout videos.",
    keywords:
      "Gymshala gallery, gym photos Paschim Vihar, gym videos Delhi, workout videos, gym interior Paschim Vihar",
  },
  "/reviews": {
    title: "Member Reviews | Gymshala Gym, Paschim Vihar Delhi",
    description:
      "Read real member reviews of Gymshala gym, Paschim Vihar, Delhi — rated 4.5 stars on Google for coaching, friendly staff and atmosphere.",
    keywords:
      "Gymshala reviews, gym ratings Paschim Vihar, best gym reviews Delhi, Gymshala Google rating",
  },
  "/contact": {
    title: "Contact Gymshala | Gym in Paschim Vihar, Delhi",
    description:
      "Visit Gymshala at Shop No. 105, DDA Market, BG-6, Paschim Vihar, Delhi 110063. Call +91 82878 71015 or WhatsApp. Open Mon–Sat, 6 AM–11 PM.",
    keywords:
      "Gymshala contact, gym address Paschim Vihar, gym phone number Delhi, gym near me Paschim Vihar, DDA Market gym",
  },
};

const BREADCRUMB_LABELS = {
  about: "About",
  programs: "Programs",
  "training-and-workout": "Training & Workout Plans",
  gallery: "Gallery",
  reviews: "Reviews",
  contact: "Contact",
};

/** BreadcrumbList structured data for subpages (null for home / 404). */
export function breadcrumbSchemaFor(path) {
  if (!path || path === "/" || path === "/404") return null;
  const segments = path.split("/").filter(Boolean);
  if (segments.length === 0) return null;
  const items = [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
  ];
  let acc = "";
  segments.forEach((seg, i) => {
    acc += `/${seg}`;
    items.push({
      "@type": "ListItem",
      position: i + 2,
      name: BREADCRUMB_LABELS[seg] || seg,
      item: `${SITE_URL}${acc}`,
    });
  });
  return { "@type": "BreadcrumbList", itemListElement: items };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: BUSINESS.name,
    description: BUSINESS.description,
    publisher: { "@id": `${SITE_URL}/#gym` },
    inLanguage: "en-IN",
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    "@id": `${SITE_URL}/#gym`,
    name: BUSINESS.name,
    description: BUSINESS.description,
    url: `${SITE_URL}/`,
    telephone: BUSINESS.telephone,
    priceRange: BUSINESS.priceRange,
    logo: `${SITE_URL}/logo.webp`,
    image: DEFAULT_OG_IMAGE,
    address: { "@type": "PostalAddress", ...BUSINESS.address },
    geo: { "@type": "GeoCoordinates", ...BUSINESS.geo },
    hasMap: BUSINESS.directionsUrl,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "06:00",
      closes: "23:00",
    },
    areaServed: BUSINESS.areaServed,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS.rating.ratingValue,
      reviewCount: BUSINESS.rating.reviewCount,
    },
  };
}
