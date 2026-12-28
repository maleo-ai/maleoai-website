'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { X } from 'lucide-react';
import { trackCTA } from '@/lib/analytics';
import InquiryForm from './InquiryForm';

// Opens the one shared project form, with the matching product or service already chosen.
export default function InquiryButton({ interest = '', location, className = 'btn-secondary', children }) {
  const t = useTranslations('inquiry');
  const tCta = useTranslations('cta');
  const [dialog, setDialog] = useState(null);
  const [formKey, setFormKey] = useState(0);
  const [mounted, setMounted] = useState(false);
  const sentRef = useRef(false);

  const show = (element) => {
    document.documentElement.style.overflow = 'hidden';
    if (!element.open) element.showModal();
  };

  useEffect(() => {
    if (!dialog) return;
    show(dialog);
    return () => { document.documentElement.style.overflow = ''; };
  }, [dialog]);

  const open = () => {
    trackCTA('discuss_project', location, { product: interest });
    if (dialog) show(dialog);
    else setMounted(true);
  };

  // The form stays mounted when closed, so a visitor who closes it by accident keeps their answers.
  const closed = () => {
    document.documentElement.style.overflow = '';
    if (!sentRef.current) return;
    sentRef.current = false;
    setFormKey((key) => key + 1);
  };

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={open} className={className}>
        {children ?? tCta('discuss')}
      </button>
      {mounted && (
        <dialog
          ref={setDialog}
          aria-label={t('title')}
          onClose={closed}
          onMouseDown={(event) => event.target === dialog && dialog.close()}
          className="m-auto w-[calc(100%-1.5rem)] max-w-2xl overflow-hidden rounded-3xl bg-white p-0 text-left text-base font-normal text-slate-900 shadow-2xl backdrop:bg-slate-950/70"
        >
          <div className="max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain">
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4 sm:px-8">
              <div>
                <h2 className="text-xl font-bold sm:text-2xl">{t('title')}</h2>
                <p className="mt-1 text-sm text-slate-600">{t('subtitle')}</p>
              </div>
              <button type="button" onClick={() => dialog.close()} aria-label={t('close')} className="-mr-2 rounded-full p-2.5 text-slate-600 hover:bg-slate-100">
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="px-5 py-6 sm:px-8">
              {dialog && <InquiryForm key={formKey} interest={interest} location={location} popupParent={dialog} onSent={() => { sentRef.current = true; }} />}
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
