import { languages, type Locale } from '../i18n/ui';
import { journalSectionPages } from './journalSections';

export interface PageTranslation {
  id: string;
  en: string;
  es?: string;
  fr?: string;
  de?: string;
  ja?: string;
}

// One entry per top-level page. Only `en` is required — `es`/`fr`/`ja` are
// added once that page actually has a translated route. A page with no
// es/fr/ja entry here simply has no translation yet; Nav and
// LanguageSwitcher both fall back to the English page rather than link to a
// 404.
//
// `ja` slugs are kept in English/romaji (mirroring the `en` path under a
// `/ja/` prefix) rather than translated into Japanese — the same convention
// this site already uses for `journal`, which stays "journal" in es/fr
// rather than becoming "diario"/"journal-fr". Keeping URL segments in Latin
// script is standard practice for Japanese-language sites and avoids
// percent-encoded URLs.
export const pageTranslations: PageTranslation[] = [
  { id: 'home', en: '/', es: '/es/', fr: '/fr/', ja: '/ja/', de: '/de/' },
  { id: 'farm', en: '/farm/', es: '/es/finca/', fr: '/fr/ferme/', ja: '/ja/farm/', de: '/de/farm/' },
  { id: 'story', en: '/story/', es: '/es/historia/', fr: '/fr/histoire/', ja: '/ja/story/', de: '/de/geschichte/' },
  { id: 'lodge', en: '/lodge/', es: '/es/lodge/', fr: '/fr/lodge/', ja: '/ja/lodge/', de: '/de/lodge/' },
  { id: 'food', en: '/food/', es: '/es/comida/', fr: '/fr/cuisine/', ja: '/ja/food/', de: '/de/kueche/' },
  { id: 'garden', en: '/garden/', es: '/es/jardin/', fr: '/fr/jardin/', ja: '/ja/garden/', de: '/de/garten/' },
  {
    id: 'wildlife',
    en: '/wildlife/',
    es: '/es/fauna-silvestre/',
    fr: '/fr/faune-sauvage/',
    ja: '/ja/wildlife/', de: '/de/tierwelt/',
  },
  { id: 'hiking', en: '/hiking/', es: '/es/senderismo/', fr: '/fr/randonnee/', ja: '/ja/hiking/', de: '/de/wandern/' },
  {
    id: 'birdwatching',
    en: '/birdwatching/',
    es: '/es/avistamiento-de-aves/',
    fr: '/fr/observation-des-oiseaux/',
    ja: '/ja/birdwatching/', de: '/de/vogelbeobachtung/',
  },
  { id: 'journal', en: '/journal/', es: '/es/journal/', fr: '/fr/journal/', ja: '/ja/journal/' },
  // One page per journal section — declared in data/journalSections.ts.
  ...journalSectionPages,
  { id: 'shop', en: '/shop/', es: '/es/tienda/', fr: '/fr/boutique/', ja: '/ja/shop/', de: '/de/hofladen/' },
  {
    id: 'rates-retreats',
    en: '/rates-retreats/',
    es: '/es/tarifas-y-retiros/',
    fr: '/fr/tarifs-et-retraites/',
    ja: '/ja/rates-retreats/', de: '/de/preise-und-retreats/',
  },
  {
    id: 'faq',
    en: '/faq/',
    es: '/es/preguntas-frecuentes/',
    fr: '/fr/faq/',
    ja: '/ja/faq/', de: '/de/faq/',
  },
  {
    id: 'contact',
    en: '/contact/',
    es: '/es/contacto/',
    fr: '/fr/contact/',
    ja: '/ja/contact/', de: '/de/kontakt/',
  },
  {
    id: 'reserve',
    en: '/reserve/',
    es: '/es/reservar/',
    fr: '/fr/reserver/',
    ja: '/ja/reserve/', de: '/de/reservieren/',
  },
  {
    id: 'legal-notice',
    en: '/legal-notice/',
    es: '/es/aviso-legal/',
    fr: '/fr/mentions-legales/',
    ja: '/ja/legal-notice/', de: '/de/rechtliche-hinweise/',
  },
  { id: 'cabin-1', en: '/cabin-1/', es: '/es/cabana-1/', fr: '/fr/cabane-1/', ja: '/ja/cabin-1/', de: '/de/huette-1/' },
  { id: 'cabin-2', en: '/cabin-2/', es: '/es/cabana-2/', fr: '/fr/cabane-2/', ja: '/ja/cabin-2/', de: '/de/huette-2/' },
  { id: 'cabin-3', en: '/cabin-3/', es: '/es/cabana-3/', fr: '/fr/cabane-3/', ja: '/ja/cabin-3/', de: '/de/huette-3/' },
];

const locales = Object.keys(languages) as Locale[];

/** The href for a given page id in a given locale, falling back to the English page. */
export function pageHref(id: string, locale: Locale): string {
  const entry = pageTranslations.find((p) => p.id === id);
  if (!entry) return '/';
  return entry[locale] ?? entry.en;
}

/**
 * Every locale a page has a real translation for, derived from its own
 * canonical `path` — no page-side wiring required. Pass whatever `path` you
 * already give `PageLayout`; if that path matches an entry below (in any
 * locale), every locale that entry has gets included. A path with no match
 * (or a dynamic per-article path, e.g. journal articles) yields `{}`, which
 * simply means no language switcher.
 */
export function pageAlternatesForPath(path: string): Partial<Record<Locale, string>> {
  const entry = pageTranslations.find((p) => locales.some((loc) => p[loc] === path));
  if (!entry) return {};
  const alternates: Partial<Record<Locale, string>> = {};
  for (const loc of locales) {
    if (entry[loc]) alternates[loc] = entry[loc];
  }
  return alternates;
}
