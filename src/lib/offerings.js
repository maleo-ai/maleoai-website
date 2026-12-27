import { academyUrl } from './academy.js';

export const BOOKING_URL = 'https://calendar.app.google/ES3Tc5KhSQTsMxhz9';
export const TALENT_URL = 'https://tally.so/r/dbAG0o';

// The one list behind the navigation, homepage cards, inquiry form and lead API.
// Names and descriptions are in messages/*.json under "offerings".
export const PRODUCTS = [
  { id: 'chat_assistly', path: '/products/chat-assistly-ai/' },
  { id: 'orchestrator', path: '/products/ai-employee-agent-orchestrator/' },
  { id: 'private_ai', path: '/products/private-ai-platform/' },
];

export const SERVICES = [
  { id: 'ai_implementation', path: '/services/ai-solutions/' },
  { id: 'ai_employee', path: '/services/ai-solutions/#ai_employee' },
  { id: 'ai_sales_agent', path: '/services/ai-solutions/#ai_sales_agent' },
  { id: 'ai_hr', path: '/services/ai-solutions/#ai_hr' },
  { id: 'geo', path: '/services/geo/' },
  { id: 'software_development', path: '/services/web-app-development/' },
  { id: 'managed_services', path: '/services/remote-tech-talent/' },
  { id: 'ai_training', external: academyUrl },
];

const offerings = [...PRODUCTS, ...SERVICES];

export const offeringHref = (id, locale) => {
  const { path, external } = offerings.find((offering) => offering.id === id);
  return external ? external(locale) : `/${locale}${path}`;
};

export const INTERESTS = [...offerings.map(({ id }) => id), 'business_partnership', 'other'];
export const TIMELINES = ['immediately', 'within_30_days', 'within_3_months', 'exploring'];
