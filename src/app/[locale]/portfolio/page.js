import Link from "next/link";
import Description from "@/app/components/services/Description";
import Hero from "@/app/components/services/Hero";
import TechOverview from "@/app/components/services/TechOverview";
import { pageMetadata } from "@/lib/site";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PortfolioCard from "./PortfolioCard";
import { portfolios } from "./portfolioData";

export async function generateMetadata({ params }) {
  return pageMetadata((await params).locale, '/portfolio/', 'portfolio');
}

const Portfolio = async ({ params }) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('portfolio');

  return (
    <div className="min-h-screen">
      <Hero title={t('heroTitle')} />

      {/* Description Section */}
      <Description
        title={t('descTitle')}
        description={t('descText')}
        subdescription={t('descSubText')}
      />

      {/* Portfolio Section */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-10 md:mb-16">
            {t('whatWeDelivered')}
          </h2>
          <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
            {portfolios.slice(0, 3).map((portfolio) => <PortfolioCard key={portfolio.slug} portfolio={portfolio} />)}
          </div>
          <div className="mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 md:max-w-[66.666%] md:gap-8">
            {portfolios.slice(3).map((portfolio) => <PortfolioCard key={portfolio.slug} portfolio={portfolio} />)}
          </div>
        </div>
      </section>

      {/* Tech Overview Section */}
      <TechOverview />

      {/* Final CTA Section */}
      <section className="bg-[#FF6B2C] text-white py-16 md:py-32">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight mb-4">
              {t('ctaTitle')}
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-white/90 text-base md:text-lg mb-6 md:mb-8 leading-relaxed">
              {t('ctaDesc')}
            </p>

            <Link
              href={`/${locale}/contact`}
              className="font-light bg-[#00A0E4] hover:bg-[#3B82F6]/90 text-white py-3 md:py-4 px-6 md:px-8 text-base md:text-lg rounded-lg w-fit"
            >
              {t('ctaButton')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
