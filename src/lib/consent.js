import { GA_TRACKING_ID, initGA, setupEngagementTracking } from './analytics';

const KEY = 'cookie_consent';

// Public write-only token; PostHog documents it as safe to ship in a website.
const POSTHOG_TOKEN = 'phc_qKQevamRhS5T5apYHq745RtdrHHTT8wGzcFS3F7zbVQw';
const onLiveSite = () => /(^|\.)maleoai\.com$/.test(window.location.hostname);

// Admin screens show leads' personal data, so they are never tracked or recorded.
const isAdmin = () => /(^|\/)admin(\/|$)/.test(window.location.pathname);

let allowed = false;
let gaStarted = false;
let posthog = null;

// 'granted', 'denied', or null when the visitor has not chosen yet.
export const getConsent = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

export const saveConsent = (choice) => {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Storage blocked: the choice holds for this page only, and the banner asks again.
  }
  applyConsent(choice);
};

export const applyConsent = (choice) => {
  allowed = choice === 'granted';
  if (allowed) startTracking();
  else stopTracking();
};

const startTracking = async () => {
  if (GA_TRACKING_ID) {
    window[`ga-disable-${GA_TRACKING_ID}`] = false;
    if (!gaStarted) {
      gaStarted = true;
      initGA();
      setupEngagementTracking();
    }
  }

  if (posthog) return posthog.opt_in_capturing({ captureEventName: false });
  if (!onLiveSite() || isAdmin()) return;
  try {
    const loaded = (await import('posthog-js')).default;
    // The visitor may have rejected, or clicked twice, while this was loading.
    if (posthog || !allowed) return;
    posthog = loaded;
    posthog.init(POSTHOG_TOKEN, {
      api_host: 'https://us.i.posthog.com',
      defaults: '2026-08-30',
      opt_out_persistence_by_default: true, // a rejection also stops PostHog from writing cookies
      before_send: (event) => (isAdmin() ? null : event),
    });
    // PostHog remembers an earlier rejection on its own.
    if (posthog.has_opted_out_capturing()) posthog.opt_in_capturing({ captureEventName: false });
  } catch (error) {
    console.warn('PostHog did not load', error);
  }
};

const stopTracking = () => {
  if (GA_TRACKING_ID) window[`ga-disable-${GA_TRACKING_ID}`] = true;
  posthog?.opt_out_capturing();

  const host = window.location.hostname;
  for (const name of document.cookie.split('; ').map((c) => c.split('=')[0])) {
    if (!/^(_ga|ph_)/.test(name)) continue;
    for (const domain of ['', `; domain=${host}`, `; domain=.${host.replace(/^www\./, '')}`]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
  try {
    // analytics_events was written by earlier versions of this site.
    Object.keys(localStorage)
      .filter((key) => key.startsWith('ph_') || key === 'analytics_events')
      .forEach((key) => localStorage.removeItem(key));
  } catch {
    // Storage blocked: nothing was stored.
  }
};

export const onConsentChangedInAnotherTab = (callback) => {
  const listener = (event) => event.key === KEY && callback(event.newValue);
  window.addEventListener('storage', listener);
  return () => window.removeEventListener('storage', listener);
};
