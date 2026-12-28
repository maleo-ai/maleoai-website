import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Check } from 'lucide-react';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { FinalCta } from '@/app/components/marketing/Sections';
import Description from '@/app/components/services/Description';
import Hero from '@/app/components/services/Hero';
import { languageAlternates, localizedUrl } from '@/lib/site';
import PortfolioCard from '../PortfolioCard';
import { portfolios } from '../portfolioData';

export const dynamicParams = false;

export const generateStaticParams = () => portfolios.map(({ slug }) => ({ slug }));

const find = (slug) => portfolios.find((portfolio) => portfolio.slug === slug) ?? notFound();

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const portfolio = find(slug);
  const t = await getTranslations({ locale, namespace: 'portfolio' });
  const title = `${t(`${portfolio.item}Title`)}: ${t(`${portfolio.item}Subtitle`)} | Maleo AI`;
  const description = portfolio[locale].meta;
  const path = `/portfolio/${slug}/`;
  return {
    title,
    description,
    alternates: { canonical: localizedUrl(locale, path), languages: languageAlternates(path) },
    openGraph: { title, description, url: localizedUrl(locale, path), siteName: 'Maleo AI', type: 'article', locale: locale === 'id' ? 'id_ID' : 'en_US' },
  };
}

export default async function PortfolioDetail({ params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('portfolio');
  const portfolio = find(slug);
  const page = portfolio[locale];
  const name = t(`${portfolio.item}Title`);

  const heading = 'text-3xl font-semibold md:text-4xl lg:text-5xl';
  const grid = 'grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-3';
  const section = 'section-container py-8 md:py-12 lg:py-16';

  return (
    <div className="min-h-screen">
      <Hero title={name} />
      <Description title={page.lead} description={page.intro} subdescription={page.detail} />

      <div className="bg-gray-50">
        <section className={section}>
          <h2 className={`${heading} mb-4 text-center md:mb-6`}>{page.problemTitle}</h2>
          <p className="mx-auto mb-8 max-w-3xl text-center text-lg text-gray-600 md:mb-12">{page.problemText}</p>
          <div className={grid}>
            {page.problems.map(([title, description], index) => (
              <div key={title} className="rounded-lg bg-white p-8 shadow-sm">
                <FontAwesomeIcon icon={portfolio.icons[index]} className="mb-6 h-12 w-12 text-[#FF6B2C]" />
                <h3 className="mb-4 text-xl font-semibold text-orange-700">{title}</h3>
                <p className="text-gray-600">{description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className={section}>
        <h2 className={`${heading} mb-4 text-center md:mb-6`}>{page.solutionTitle}</h2>
        <p className="mx-auto mb-8 max-w-3xl text-center text-lg text-gray-600 md:mb-12">{page.solutionText}</p>
        <div className={grid}>
          {page.solutions.map(([title, description]) => (
            <div key={title} className="rounded-lg bg-[#F8F8F8] p-8">
              <Check className="mb-4 h-10 w-10 text-[#FF6B2C]" aria-hidden="true" />
              <h3 className="mb-4 text-xl font-semibold text-orange-700">{title}</h3>
              <p className="text-gray-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {portfolio.video && (
        <section className={section}>
          <h2 className={`${heading} mb-8 text-center md:mb-12`}>{t('demo')}</h2>
          <iframe
            className="mx-auto aspect-video w-full max-w-4xl rounded-lg shadow-lg"
            src={portfolio.video}
            title={`${t('demo')}: ${name}`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </section>
      )}

      <div className="bg-gray-50">
        <section className={section}>
          <h2 className={`${heading} mb-6 md:mb-8`}>{t('different')}</h2>
          {page.different.map((text) => <p key={text} className="mb-4 max-w-4xl text-lg leading-relaxed text-gray-600">{text}</p>)}
        </section>
      </div>

      <section className="section-container py-12 md:py-20">
        <h2 className="mb-10 text-center text-3xl font-semibold md:mb-16 md:text-4xl">{t('more')}</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {portfolios.filter((other) => other !== portfolio).map((other) => <PortfolioCard key={other.slug} portfolio={other} />)}
        </div>
      </section>

      <FinalCta title={page.ctaTitle} body={page.ctaText} location={`portfolio_${slug.replaceAll('-', '_')}`} />
    </div>
  );
}
