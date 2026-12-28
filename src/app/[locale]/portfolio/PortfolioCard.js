import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';

export default function PortfolioCard({ portfolio: { item, slug, image } }) {
  const t = useTranslations('portfolio');
  const locale = useLocale();
  return (
    <div className="flex flex-col rounded-lg bg-gray-50 p-8">
      <div className="mb-6 flex h-48 w-full items-center justify-center">
        <Image src={image} alt="" width={800} height={600} className="h-full w-full object-contain" />
      </div>
      <h3 className="mb-2 text-xl font-semibold text-orange-700">{t(`${item}Title`)}</h3>
      <p className="mb-4 text-sm text-gray-600">{t(`${item}Subtitle`)}</p>
      <p className="mb-6 flex-grow text-sm text-gray-600">{t(`${item}Overview`)}</p>
      <Link
        href={`/${locale}/portfolio/${slug}/`}
        aria-label={`${t('learnMore')}: ${t(`${item}Title`)}`}
        className="mt-auto inline-block w-full rounded-lg border border-orange-700 bg-white px-8 py-3 text-center text-orange-700 transition-colors duration-200 hover:bg-orange-700 hover:text-white"
      >
        {t('learnMore')}
      </Link>
    </div>
  );
}
