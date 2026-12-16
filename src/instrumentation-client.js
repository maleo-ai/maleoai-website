import posthog from 'posthog-js';

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;

// Admin screens show leads' personal data, so they are never tracked or recorded.
const isAdmin = () => /(^|\/)admin(\/|$)/.test(window.location.pathname);

if (token && !isAdmin()) {
  posthog.init(token, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com',
    defaults: '2026-08-30',
    before_send: (event) => (isAdmin() ? null : event),
  });
}
