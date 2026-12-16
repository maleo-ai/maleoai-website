'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { applyConsent, getConsent, onConsentChangedInAnotherTab, saveConsent } from '@/lib/consent';

const OPEN_EVENT = 'open-cookie-settings';
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT));

// Nothing is tracked until the visitor accepts.
export default function CookieBanner() {
  const t = useTranslations('cookies');
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const rejectRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    const consent = getConsent();
    applyConsent(consent);
    setOpen(!consent);

    const reopen = () => {
      openerRef.current = document.activeElement;
      setOpen(true);
      requestAnimationFrame(() => rejectRef.current?.focus());
    };
    window.addEventListener(OPEN_EVENT, reopen);
    const stopListening = onConsentChangedInAnotherTab((choice) => {
      applyConsent(choice);
      setOpen(!choice);
    });
    return () => {
      window.removeEventListener(OPEN_EVENT, reopen);
      stopListening();
    };
  }, []);

  if (!open) return null;

  const choose = (choice) => {
    saveConsent(choice);
    setOpen(false);
    openerRef.current?.focus();
  };

  const button =
    'min-h-[46px] rounded-full bg-slate-900 px-5 text-[15px] font-semibold text-white whitespace-nowrap hover:bg-slate-700 transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-orange-500';

  return (
    <section
      aria-label={t('settings')}
      className="fixed inset-x-2.5 bottom-2.5 z-30 mx-auto flex max-w-5xl flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl md:inset-x-4 md:bottom-4 md:flex-row md:items-center md:gap-6 md:px-5"
    >
      <p className="flex-1 text-[15px] leading-normal text-slate-900">
        {t('text')}{' '}
        <Link href={`/${locale}/privacy`} className="font-semibold text-orange-700 underline underline-offset-4">
          {t('policy')}
        </Link>
      </p>
      <div className="grid flex-none grid-cols-2 gap-2.5">
        <button ref={rejectRef} type="button" onClick={() => choose('denied')} className={button}>
          {t('reject')}
        </button>
        <button type="button" onClick={() => choose('granted')} className={button}>
          {t('accept')}
        </button>
      </div>
    </section>
  );
}
