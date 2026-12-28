import { GA_TRACKING_ID, connectPostHog, holdEvents, initGA, setupEngagementTracking } from './analytics';

const KEY = 'cookie_consent';

// Public write-only token; PostHog documents it as safe to ship in a website.
const POSTHOG_TOKEN = 'phc_qKQevamRhS5T5apYHq745RtdrHHTT8wGzcFS3F7zbVQw';
const onLiveSite = () => /(^|\.)maleoai\.com$/.test(window.location.hostname);

// Admin screens show leads' personal data, so they are never tracked or recorded.
const isAdmin = () => /(^|\/)admin(\/|$)/.test(window.location.pathname);

// The campaign link a visitor arrived with. Kept in memory only, because they may accept cookies a few pages later.
const landingCampaign =
  typeof window === 'undefined'
    ? {}
    : Object.fromEntries([...new URLSearchParams(window.location.search)].filter(([key]) => /^utm_(source|medium|campaign|content|term)$/.test(key)));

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
  if (!onLiveSite()) return; // previews and local copies never mix with real visits
  if (GA_TRACKING_ID) {
    window[`ga-disable-${GA_TRACKING_ID}`] = false;
    if (!gaStarted) {
      gaStarted = true;
      initGA();
      setupEngagementTracking();
    }
  }

  if (posthog) return posthog.opt_in_capturing({ captureEventName: false });
  if (isAdmin()) return;
  holdEvents(true);
  try {
    const loaded = (await import('posthog-js')).default;
    // The visitor may have rejected, or clicked twice, while this was loading.
    if (posthog || !allowed) return;
    posthog = loaded;
    posthog.init(POSTHOG_TOKEN, {
      api_host: 'https://us.i.posthog.com',
      defaults: '2026-08-30',
      opt_out_persistence_by_default: true, // a rejection also stops PostHog from writing cookies
      loaded: (client) => client.register(landingCampaign),
      before_send: (event) => {
        if (!event || isAdmin()) return null;
        event.properties.locale = window.location.pathname.split('/')[1];
        return event;
      },
    });
    // PostHog remembers an earlier rejection on its own.
    if (posthog.has_opted_out_capturing()) posthog.opt_in_capturing({ captureEventName: false });
    connectPostHog(posthog);
  } catch (error) {
    console.warn('PostHog did not load', error);
  }
};

const stopTracking = () => {
  if (GA_TRACKING_ID) window[`ga-disable-${GA_TRACKING_ID}`] = true;
  posthog?.opt_out_capturing();
  holdEvents(false);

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
