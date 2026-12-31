import { asiaCities } from "./cities/asia";
import { australiaCities } from "./cities/australia";
import { canadaCities } from "./cities/canada";
import { europeCities } from "./cities/europe";
import { latinAmericaCities } from "./cities/latinAmerica";
import { middleEastAfricaCities } from "./cities/middleEastAfrica";
import { nordicCities } from "./cities/nordics";
import { uaeCities } from "./cities/uae";
import { ukCities } from "./cities/uk";
import { usCities } from "./cities/us";
import type { Photo } from "./photos";
import type { BoxRef } from "./designServices";
import type { Faq } from "./rigidStyles";

/**
 * City landing pages (CITY_PAGES_PLAN.md). A city is added only when every field is filled with facts checked
 * against the source named beside them. Never claim a local office, client or address that is not real.
 */
export type CitySector = {
  /** Large figure exactly as the source gives it, e.g. "64,000+". */
  figure: string;
  figureLabel: string;
  name: string;
  /** What that means for packaging in this city. */
  text: string;
  /** Packaging design service slugs. */
  services: string[];
  photo: Photo;
};

export type CityRule = { scope: string; title: string; text: string };

export type City = {
  slug: string;
  country: string;
  name: string;
  /** Meta description and structured data. */
  description: string;
  lead: string;
  sectorsTitle: string;
  sectors: CitySector[];
  rulesTitle: string;
  rules: CityRule[];
  sources: Array<{ label: string; url: string }>;
  lastReviewed: string;
  /** How we work with brands there. */
  workingTitle: string;
  working: Array<{ title: string; text: string }>;
  boxesText: string;
  boxes: BoxRef[];
  guideSlugs: string[];
  faqs: Faq[];
};

export const cities: City[] = [...canadaCities, ...usCities, ...ukCities, ...uaeCities, ...australiaCities, ...europeCities, ...nordicCities, ...latinAmericaCities, ...asiaCities, ...middleEastAfricaCities];

export const cityHref = (c: Pick<City, "country" | "slug">) => `/countries/${c.country}/${c.slug}`;
export const getCity = (country: string, slug: string) => cities.find((c) => c.country === country && c.slug === slug);
