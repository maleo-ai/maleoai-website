import { getTranslations } from 'next-intl/server';
import { SITE_URL } from './seo-utils';

// path starts and ends with a slash and has no locale, for example "/products/chat-assistly-ai/"
export const localizedUrl = (locale, path) => `${SITE_URL}/${locale}${path}`;

export const languageAlternates = (path) => ({
  en: localizedUrl('en', path),
  id: localizedUrl('id', path),
  'x-default': localizedUrl('en', path),
});

export async function pageMetadata(locale, path, key) {
  const t = await getTranslations({ locale, namespace: 'meta' });
  const title = t(`${key}.title`);
  const description = t(`${key}.description`);
  const url = localizedUrl(locale, path);
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: { title, description, url, siteName: 'Maleo AI', type: 'website', locale: locale === 'id' ? 'id_ID' : 'en_US' },
  };
}

// JSON-LD inside a script tag: "<" must not be able to close it
export const jsonLd = (data) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });
