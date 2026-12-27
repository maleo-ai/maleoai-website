import { SITE_URL } from '@/lib/seo-utils';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin/', '/api/', '/en/test/', '/id/test/'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
