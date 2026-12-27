import { INTERESTS, TIMELINES } from './offerings.js';

// shortcut: common free mail providers only, extend when others show up in the leads
const FREE_EMAIL = /@(?:(?:gmail|googlemail|yahoo|ymail|hotmail|outlook|icloud|aol|proton|protonmail|gmx|yandex)\.(?:com|net|me|[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})|(?:me|mail|live|msn)\.com)$/i;

export const isBusinessEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && !FREE_EMAIL.test(email);

const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

// Returns the cleaned inquiry, or null when a required answer is missing or not valid.
export function parseInquiry(body) {
  const inquiry = {
    interest: body?.interest,
    name: text(body?.name, 120),
    company: text(body?.company, 160),
    email: text(body?.email, 254).toLowerCase(),
    whatsapp: text(body?.whatsapp, 30),
    goal: text(body?.goal, 2000),
    timeline: body?.timeline,
    contactByPhone: body?.contactByPhone === true,
    phoneConsent: body?.phoneConsent === true,
    marketingOptIn: body?.marketingOptIn === true,
  };
  const valid =
    INTERESTS.includes(inquiry.interest) &&
    TIMELINES.includes(inquiry.timeline) &&
    inquiry.name && inquiry.company && inquiry.goal &&
    isBusinessEmail(inquiry.email) &&
    (!inquiry.contactByPhone || (inquiry.whatsapp && inquiry.phoneConsent));
  return valid ? inquiry : null;
}

export function triage({ interest, timeline }) {
  if (interest === 'business_partnership') return 'Partnership';
  if (timeline === 'exploring') return 'Low priority';
  if (timeline === 'immediately' && interest !== 'other') return 'Priority';
  return 'Follow up next';
}
