'use client';

import { useId, useImperativeHandle, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import IntlTelInput, { intlTelInput } from '@intl-tel-input/react';
import 'intl-tel-input/styles';

// Falls back to Indonesia when the country is unknown.
const detectCountry = async () => {
  try {
    const response = await fetch('/api/country/', { signal: AbortSignal.timeout(3000) });
    const country = (await response.json()).country?.toLowerCase();
    return intlTelInput.getAllCountries().some(({ iso2 }) => iso2 === country) ? country : 'id';
  } catch {
    return 'id';
  }
};

const loadUtils = () => import('intl-tel-input/utils');

// ref.read() returns the number with its country code, '' when empty, or null after showing that it is not valid.
// popupParent is the open <dialog>, if any: a country list outside it cannot be clicked.
export default function WhatsAppField({ ref, required = false, popupParent = null }) {
  const t = useTranslations('inquiry');
  const id = useId();
  const phoneRef = useRef(null);
  const [error, setError] = useState('');

  const showError = (message) => {
    setError(message);
    phoneRef.current.getInput().focus();
    return null;
  };

  useImperativeHandle(ref, () => ({
    read() {
      const phone = phoneRef.current.getInstance();
      const input = phoneRef.current.getInput();
      const typed = input.value.trim();
      if (!typed) return required ? showError(t('phoneNeeded')) : '';
      // The number checker loads separately; without it, send what was typed rather than block the form.
      if (!intlTelInput.utils) {
        return typed.startsWith('+') ? typed : `+${phone.getSelectedCountry()?.dialCode ?? ''} ${typed}`;
      }
      if (phone.isValidNumber()) return phone.getNumber();
      return showError(t(required ? 'phoneNeeded' : 'phoneError'));
    },
  }));

  const clearError = () => setError('');

  // Typing "+" opens the country search. When a whole number follows, move it back into the field.
  const prepareCountrySearch = () => {
    const search = (popupParent ?? document).querySelector('.iti__search-input');
    search.closest('[role="dialog"]').setAttribute('aria-label', t('countrySearch'));
    search.oninput = () => {
      if (!/^\+[\d\s-]{8,}$/.test(search.value)) return;
      const phone = phoneRef.current.getInstance();
      phone.setNumber(search.value);
      phone.closeCountrySelector();
      phoneRef.current.getInput().focus();
    };
  };

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-800">
        {t('phone')} {!required && <span className="font-normal text-slate-600">({t('optional')})</span>}
      </label>
      <IntlTelInput
        ref={phoneRef}
        initialCountryLookup={detectCountry}
        loadUtils={loadUtils}
        fullscreenParent={popupParent}
        containerClass="w-full"
        onChangeNumber={clearError}
        onChangeCountry={clearError}
        onOpenCountrySelector={prepareCountrySearch}
        inputProps={{
          id,
          'aria-invalid': Boolean(error),
          'aria-describedby': error ? `${id}-error` : undefined,
          name: 'whatsapp',
          autoComplete: 'tel',
          className: 'field',
        }}
      />
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  );
}
