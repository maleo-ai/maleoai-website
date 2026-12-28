'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Pause, Play } from 'lucide-react';

// Flags: each client's country. Aircall is its US office, BytePlus is its parent company's origin (website brief).
const LOGOS = [
  { name: 'Cork Protocol', file: 'Cork.jpeg', country: 'us', flag: '🇺🇸' },
  { name: 'MapTrack', file: 'MapTrack.jpeg', country: 'au', flag: '🇦🇺' },
  { name: 'Aircall', file: 'Aircall.svg', country: 'us', flag: '🇺🇸' },
  { name: 'Syncorp AI', file: 'Syncorp.svg', country: 'ae', flag: '🇦🇪' },
  { name: 'Training Notebook', file: 'TTN.svg', country: 'us', flag: '🇺🇸' },
  { name: 'BytePlus', file: 'BytePlus.svg', country: 'cn', flag: '🇨🇳' },
  { name: 'WangDataMarket', file: 'WangDataMarket.svg', country: 'th', flag: '🇹🇭' },
  { name: 'Atumcell', file: 'Atumcell.png', country: 'us', flag: '🇺🇸' },
];

export default function LogoStrip() {
  const t = useTranslations('logos');
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;

  return (
    <div className="mt-20">
      <div className="section-container mb-6 flex items-center justify-between gap-4">
        <h3 className="text-2xl font-extrabold tracking-tight text-slate-900">{t('title')}</h3>
        <button type="button" onClick={() => setPaused(!paused)} aria-label={t(paused ? 'play' : 'pause')} className="grid h-11 w-11 flex-none place-items-center rounded-full border border-slate-300 text-slate-900 transition-colors hover:border-slate-900 motion-reduce:hidden">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
      <div className="overflow-hidden motion-reduce:overflow-visible">
        {/* The second copy only fills the gap while the row loops */}
        <div className="marquee flex w-max motion-reduce:w-auto" style={{ animationPlayState: paused ? 'paused' : undefined }}>
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className={`flex flex-none gap-6 pr-6 motion-reduce:flex-1 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-4 ${copy ? 'motion-reduce:hidden' : ''}`}>
              {LOGOS.map(({ name, file, country, flag }) => (
                <li key={name} className="relative flex h-32 w-56 flex-none flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-3 md:w-64">
                  <span role="img" aria-label={t(`countries.${country}`)} className="absolute right-3 top-2 text-base leading-none">{flag}</span>
                  <span className="relative block h-12 w-40">
                    <Image src={`/assets/companies/${file}`} alt="" fill sizes="160px" className="object-contain" />
                  </span>
                  <span className="mt-2 text-xs font-semibold text-slate-700">{name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
