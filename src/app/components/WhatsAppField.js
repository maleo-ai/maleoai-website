'use client';

import { useImperativeHandle, useRef } from 'react';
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
export default function WhatsAppField({ ref }) {
  const phoneRef = useRef(null);

  useImperativeHandle(ref, () => ({
    read() {
      const phone = phoneRef.current.getInstance();
      const input = phoneRef.current.getInput();
      const typed = input.value.trim();
      if (!typed) return '';
      // The number checker loads separately; without it, send what was typed rather than block the form.
      if (!intlTelInput.utils) {
        return typed.startsWith('+') ? typed : `+${phone.getSelectedCountry()?.dialCode ?? ''} ${typed}`;
      }
      if (phone.isValidNumber()) return phone.getNumber();
      input.setCustomValidity('Enter a valid WhatsApp number, or leave it empty.');
      input.reportValidity();
      return null;
    },
  }));

  const clearError = () => phoneRef.current?.getInput()?.setCustomValidity('');

  // Typing "+" opens the country search. When a whole number follows, move it back into the field.
  const prepareCountrySearch = () => {
    const search = document.querySelector('.iti__search-input');
    search.closest('[role="dialog"]').setAttribute('aria-label', 'Select a country');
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
      <label htmlFor="lead-whatsapp" className="block text-sm font-medium text-slate-700 mb-2">
        WhatsApp Number (Optional)
      </label>
      <IntlTelInput
        ref={phoneRef}
        initialCountryLookup={detectCountry}
        loadUtils={loadUtils}
        containerClass="w-full"
        onChangeNumber={clearError}
        onChangeCountry={clearError}
        onOpenCountrySelector={prepareCountrySearch}
        inputProps={{
          id: 'lead-whatsapp',
          name: 'whatsapp',
          autoComplete: 'tel',
          className:
            'w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all',
        }}
      />
    </div>
  );
}
