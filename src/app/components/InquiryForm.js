'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { CircleCheck, LoaderCircle } from 'lucide-react';
import { capture, trackEvent } from '@/lib/analytics';
import { isBusinessEmail } from '@/lib/inquiry';
import { PRODUCTS, SERVICES, TIMELINES } from '@/lib/offerings';
import WhatsAppField from './WhatsAppField';

export default function InquiryForm({ interest = '', location = 'contact_page', popupParent, onSent }) {
  const t = useTranslations('inquiry');
  const tOffer = useTranslations('offerings');
  const locale = useLocale();
  const id = useId();
  const phoneRef = useRef(null);
  const emailRef = useRef(null);
  const doneRef = useRef(null);
  const [byPhone, setByPhone] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [status, setStatus] = useState('idle'); // idle, sending, slow, failed, sent

  useEffect(() => {
    if (status === 'sent') doneRef.current?.focus();
    if (status !== 'sending') return;
    const timer = setTimeout(() => setStatus('slow'), 10000);
    return () => clearTimeout(timer);
  }, [status]);

  const busy = status === 'sending' || status === 'slow';

  const submit = async (event) => {
    event.preventDefault();
    if (busy) return;
    const answers = Object.fromEntries(new FormData(event.currentTarget));
    if (!isBusinessEmail(answers.email.trim())) {
      setEmailError(true);
      emailRef.current.focus();
      return;
    }
    const whatsapp = phoneRef.current.read();
    if (whatsapp === null) return;

    setStatus('sending');
    // Only the chosen options go to analytics, never what the visitor typed
    const choices = { form_type: 'project_inquiry', interest: answers.interest, timeline: answers.timeline };
    const inquiry = { product: answers.interest, timeline: answers.timeline, placement: location };
    try {
      const response = await fetch('/api/leads/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(30000),
        body: JSON.stringify({
          ...answers,
          whatsapp,
          contactByPhone: byPhone,
          phoneConsent: answers.phoneConsent === 'on',
          marketingOptIn: answers.marketingOptIn === 'on',
          pageUrl: window.location.href,
          referrer: document.referrer,
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      trackEvent('form_submit_success', choices);
      capture('project_inquiry_submitted', inquiry);
      setStatus('sent');
      onSent?.();
    } catch {
      trackEvent('form_submit_error', choices);
      capture('project_inquiry_failed', inquiry);
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="py-10 text-center outline-none">
        <CircleCheck className="mx-auto mb-4 h-12 w-12 text-green-700" aria-hidden="true" />
        <p className="mx-auto max-w-sm text-xl font-bold text-slate-900">{t(byPhone ? 'successPhone' : 'successEmail')}</p>
      </div>
    );
  }

  const label = 'mb-1.5 block text-sm font-semibold text-slate-800';
  const check = 'mt-1 h-4 w-4 flex-none accent-orange-600';

  return (
    <form onSubmit={submit} className="space-y-5" aria-busy={busy}>
      <div>
        <label htmlFor={`${id}-interest`} className={label}>{t('interest')}</label>
        <select id={`${id}-interest`} name="interest" required defaultValue={interest} className="field">
          <option value="" disabled>{t('interestPlaceholder')}</option>
          <optgroup label={tOffer('products')}>
            {PRODUCTS.map((item) => <option key={item.id} value={item.id}>{tOffer(`${item.id}.name`)}</option>)}
          </optgroup>
          <optgroup label={tOffer('services')}>
            {SERVICES.map((item) => <option key={item.id} value={item.id}>{tOffer(`${item.id}.name`)}</option>)}
          </optgroup>
          <optgroup label={tOffer('partnership')}>
            <option value="business_partnership">{tOffer('business_partnership.name')}</option>
          </optgroup>
          <option value="other">{tOffer('other.name')}</option>
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>{t('name')}</label>
          <input id={`${id}-name`} name="name" required maxLength={120} autoComplete="name" className="field" />
        </div>
        <div>
          <label htmlFor={`${id}-company`} className={label}>{t('company')}</label>
          <input id={`${id}-company`} name="company" required maxLength={160} autoComplete="organization" className="field" />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>{t('email')}</label>
          <input
            ref={emailRef}
            id={`${id}-email`}
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="work email"
            aria-invalid={emailError}
            aria-describedby={`${id}-email-note`}
            onChange={() => setEmailError(false)}
            onBlur={(event) => setEmailError(event.target.value !== '' && !isBusinessEmail(event.target.value.trim()))}
            className="field"
          />
          <p id={`${id}-email-note`} role={emailError ? 'alert' : undefined} className={`mt-1.5 text-sm ${emailError ? 'text-red-700' : 'text-slate-600'}`}>
            {t(emailError ? 'emailError' : 'emailHint')}
          </p>
        </div>
        <WhatsAppField ref={phoneRef} required={byPhone} popupParent={popupParent} />
      </div>

      <div>
        <label htmlFor={`${id}-goal`} className={label}>{t('goal')}</label>
        <textarea id={`${id}-goal`} name="goal" required rows={3} maxLength={2000} placeholder={t('goalPlaceholder')} aria-describedby={`${id}-goal-note`} className="field resize-y" />
        <p id={`${id}-goal-note`} className="mt-1 text-sm text-slate-600">{t('goalHint')}</p>
      </div>

      <fieldset>
        <legend className={label}>{t('timeline')}</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {TIMELINES.map((value) => (
            <label key={value} className="choice">
              <input type="radio" name="timeline" value={value} required className="sr-only" />
              {t(`timelines.${value}`)}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={label}>{t('contact')}</legend>
        <div className="grid grid-cols-2 gap-2">
          {[false, true].map((phone) => (
            <label key={String(phone)} className="choice">
              <input type="radio" name="contactBy" value={phone ? 'phone' : 'email'} checked={byPhone === phone} onChange={() => setByPhone(phone)} className="sr-only" />
              {t(phone ? 'contactPhone' : 'contactEmail')}
            </label>
          ))}
        </div>
        {byPhone && (
          <label className="mt-3 flex gap-3 text-sm text-slate-700">
            <input type="checkbox" name="phoneConsent" required className={check} />
            {t('phoneConsent')}
          </label>
        )}
      </fieldset>

      <label className="flex gap-3 text-sm text-slate-700">
        <input type="checkbox" name="marketingOptIn" className={check} />
        {t('marketing')}
      </label>

      <div role="alert">
        {status === 'failed' && <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">{t('error')}</p>}
      </div>

      <button type="submit" disabled={busy} className="btn-primary w-full disabled:cursor-wait disabled:opacity-70">
        {busy && <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />}
        {t(busy ? 'submitting' : 'submit')}
      </button>
      <p role="status" className="text-center text-sm text-slate-600">
        {status === 'slow' ? t('slow') : t.rich('privacy', {
          link: (text) => <Link href={`/${locale}/privacy/`} target="_blank" className="font-semibold text-orange-700 underline underline-offset-4">{text}</Link>,
        })}
      </p>
    </form>
  );
}
