// Articles that exist in both languages, each under its own slug.
const ARTICLE_PAIRS = [
  { en: 'ai-for-hotels-villas-and-restaurants', id: 'ai-untuk-hotel-villa-dan-restoran' },
  { en: 'ai-implementation-in-companies', id: 'implementasi-ai-di-perusahaan' },
  {
    en: 'byteplus-startup-connect-bali-strategy-for-turning-ai-into-a-sustainable-income-source-in-indonesia',
    id: 'byteplus-startup-connect-bali-strategi-mengubah-ai-jadi-sumber-income-berkelanjutan-di-indonesia',
  },
  {
    en: 'digital-transformation-for-indonesian-businesses-looking-to-grow-faster-with-maleo-ai',
    id: 'transformasi-digital-untuk-bisnis-indonesia-yang-ingin-tumbuh-lebih-cepat-bersama-maleo-ai',
  },
];

export const articlePair = (slug) => ARTICLE_PAIRS.find((pair) => pair.en === slug || pair.id === slug);

// The same page in the other language. Articles without a translation lead to the article list.
export function languagePath(pathname, to) {
  const path = pathname.replace(/^\/(en|id)(?=\/|$)/, '');
  const slug = path.match(/^\/insights\/([^/]+)/)?.[1];
  if (!slug) return `/${to}${path || '/'}`;
  const twin = articlePair(slug)?.[to];
  return `/${to}/insights/${twin ? `${twin}/` : ''}`;
}

// shortcut: articles have no language field, so it is read from common words; add a column when a third language comes
export function articleLanguage(text) {
  const count = (words) => (text.match(words) ?? []).length;
  return count(/\b(yang|dan|untuk|dengan|dari)\b/gi) > count(/\b(the|and|for|with|of)\b/gi) ? 'id' : 'en';
}
