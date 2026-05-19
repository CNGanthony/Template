export type SiteId = 1 | 2 | 3 | 4 | 5 | 6;

export interface SiteConfig {
  id: SiteId;
  path: string;
  label: string;
  brand: string;
  tagline: string;
  phoneDisplay: string;
  phoneHref: string;
  themeClass: string;
  nav: { to: string; label: string; hash?: string }[];
  ctaLabel: string;
  ctaTo: string;
  available: boolean;
}

export const SITES: Record<SiteId, SiteConfig> = {
  1: {
    id: 1,
    path: "/",
    label: "Website 1 · Landscaping",
    brand: "Greenline",
    tagline: "Lawn & Landscape",
    phoneDisplay: "(555) 240-7833",
    phoneHref: "tel:+15552407833",
    themeClass: "",
    nav: [
      { to: "/", label: "Home" },
      { to: "/services", label: "Services" },
      { to: "/about", label: "About" },
      { to: "/contact", label: "Get a Quote" },
    ],
    ctaLabel: "Free Quote",
    ctaTo: "/contact",
    available: true,
  },
  2: {
    id: 2,
    path: "/w2",
    label: "Website 2 · Barbershop",
    brand: "Ironclad",
    tagline: "Barber Co.",
    phoneDisplay: "(555) 318-2200",
    phoneHref: "tel:+15553182200",
    themeClass: "theme-barber",
    nav: [
      { to: "/w2", label: "Home" },
      { to: "/w2", label: "Services", hash: "services" },
      { to: "/w2", label: "Gallery", hash: "gallery" },
      { to: "/w2", label: "Stylists", hash: "stylists" },
      { to: "/w2", label: "Book", hash: "book" },
    ],
    ctaLabel: "Book Now",
    ctaTo: "/w2",
    available: true,
  },
  3: {
    id: 3,
    path: "/w3",
    label: "Website 3 · Café",
    brand: "Maison",
    tagline: "Café & Kitchen",
    phoneDisplay: "(555) 904-1100",
    phoneHref: "tel:+15559041100",
    themeClass: "theme-cafe",
    nav: [
      { to: "/w3", label: "Home" },
      { to: "/w3", label: "Menu", hash: "menu" },
      { to: "/w3", label: "Hours", hash: "hours" },
      { to: "/w3", label: "Visit", hash: "visit" },
      { to: "/w3", label: "Reserve", hash: "reserve" },
    ],
    ctaLabel: "Reserve",
    ctaTo: "/w3",
    available: true,
  },
  4: {
    id: 4,
    path: "/w4",
    label: "Website 4 · Remodeling",
    brand: "Northbridge",
    tagline: "Home Remodeling",
    phoneDisplay: "(555) 612-4400",
    phoneHref: "tel:+15556124400",
    themeClass: "theme-contractor",
    nav: [
      { to: "/w4", label: "Home" },
      { to: "/w4", label: "Services", hash: "services" },
      { to: "/w4", label: "Projects", hash: "projects" },
      { to: "/w4", label: "Reviews", hash: "reviews" },
      { to: "/w4", label: "Estimate", hash: "estimate" },
    ],
    ctaLabel: "Free Estimate",
    ctaTo: "/w4",
    available: true,
  },
  5: {
    id: 5,
    path: "/w5",
    label: "Website 5 · Real Estate Agent",
    brand: "Avery Sinclair",
    tagline: "Luxury Real Estate",
    phoneDisplay: "(555) 419-2200",
    phoneHref: "tel:+15554192200",
    themeClass: "theme-realty",
    nav: [
      { to: "/w5", label: "Home" },
      { to: "/w5", label: "Listings", hash: "listings" },
      { to: "/w5", label: "About", hash: "about" },
      { to: "/w5", label: "Reviews", hash: "reviews" },
      { to: "/w5", label: "Valuation", hash: "valuation" },
    ],
    ctaLabel: "Home Valuation",
    ctaTo: "/w5",
    available: true,
  },
  6: {
    id: 6,
    path: "/w6",
    label: "Website 6 · Universal Template",
    brand: "Northrow",
    tagline: "Studio Template",
    phoneDisplay: "(555) 027-9090",
    phoneHref: "tel:+15550279090",
    themeClass: "theme-studio",
    nav: [
      { to: "/w6", label: "Home" },
      { to: "/w6", label: "Services", hash: "services" },
      { to: "/w6", label: "About", hash: "about" },
      { to: "/w6", label: "Reviews", hash: "reviews" },
      { to: "/w6", label: "FAQ", hash: "faq" },
      { to: "/w6", label: "Contact", hash: "contact" },
    ],
    ctaLabel: "Get in touch",
    ctaTo: "/w6",
    available: true,
  },
};

export function getSiteFromPath(pathname: string): SiteConfig {
  if (pathname.startsWith("/w2")) return SITES[2];
  if (pathname.startsWith("/w3")) return SITES[3];
  if (pathname.startsWith("/w4")) return SITES[4];
  if (pathname.startsWith("/w5")) return SITES[5];
  if (pathname.startsWith("/w6")) return SITES[6];
  return SITES[1];
}
