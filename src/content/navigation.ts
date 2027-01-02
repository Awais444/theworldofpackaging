import { designHref, designServices } from "./designServices";
import { industries } from "./industries";
import { featuredCountries } from "./linking";

export type NavLink = { label: string; href: string; /** ISO code: shows a flag (footer countries). */ iso2?: string };
export type NavGroup = { title: string; href?: string; links: NavLink[] };

/** Every quote CTA points here, so the route moves in one place . */
import { quoteHref } from "./links";
export { quoteHref };

const designLink = (slug: string): NavLink => {
  const d = designServices.find((x) => x.slug === slug)!;
  return { label: d.name.replace(/ Design$/, "").replace(/ Packaging$/, ""), href: designHref(slug) };
};

/** Footer column "Branding". The header menus live in ./menu.ts. */
const brandingMenu: NavLink[] = [
  { label: "Brand Identity", href: "/services/brand-identity" },
  { label: "Logo Design", href: "/services/logo-design" },
  { label: "Packaging Brand Strategy", href: designHref("packaging-brand-strategy") },
  { label: "Packages", href: "/packages" },
];

export const footerNav: NavGroup[] = [
  {
    title: "Packaging Design",
    links: [
      { label: "All design services", href: "/packaging-design" },
      ...["cosmetic-packaging-design", "food-packaging-design", "coffee-tea-packaging-design", "supplement-label-design", "label-design", "rigid-luxury-box-design"].map(designLink),
    ],
  },
  {
    title: "Branding",
    links: [
      ...brandingMenu,
      { label: "Packaging redesign", href: designHref("packaging-redesign") },
      { label: "All branding services", href: "/services" },
    ].slice(0, 6),
  },
  {
    title: "Boxes",
    links: [
      { label: "All boxes", href: "/boxes" },
      { label: "Rigid boxes", href: "/rigid-boxes" },
      { label: "Collapsible rigid boxes", href: "/collapsible-rigid-boxes" },
      { label: "Printed boxes", href: "/printed-boxes" },
      { label: "Mailer boxes", href: "/printed-boxes/mailer" },
      { label: "Magnetic boxes", href: "/rigid-boxes/magnetic-closure" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Factory", href: "/factory" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Pricing", href: "/pricing" },
      { label: "Shipping", href: "/shipping" },
      { label: "FAQ", href: "/faq" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

/** Footer chip row: industries. */
export const footerIndustries: NavLink[] = [
  ...["cosmetics", "perfume", "jewelry", "supplements", "food-bakery", "chocolates", "candles"].map((slug) => ({ label: industries.find((i) => i.slug === slug)!.name, href: `/industries/${slug}` })),
];

/** Footer chip row: top countries with flags. */
export const footerCountries: NavLink[] = featuredCountries(10).map((c) => ({ label: c.name, href: `/countries/${c.slug}`, iso2: c.iso2 }));

export const legalNav: NavLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Sitemap", href: "/sitemap.xml" },
];
