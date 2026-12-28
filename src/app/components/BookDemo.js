'use client';

import { useTranslations } from 'next-intl';
import { trackCTA } from '@/lib/analytics';
import { BOOKING_URL } from '@/lib/offerings';

export default function BookDemo({ location, className = 'btn-primary' }) {
  const t = useTranslations('cta');
  return (
    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackCTA('book_demo', location, { destination: BOOKING_URL })} className={className}>
      {t('bookDemo')}
      <span className="sr-only"> {t('newTab')}</span>
    </a>
  );
}
