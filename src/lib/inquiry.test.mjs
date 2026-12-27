// Run: node --test src/lib/inquiry.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { isBusinessEmail, parseInquiry, triage } from './inquiry.js';

const valid = {
  interest: 'orchestrator', name: ' Nora ', company: 'Lakeside', email: 'Nora@Lakeside.com',
  goal: 'Faster replies', timeline: 'immediately',
};

test('accepts a complete inquiry and cleans it', () => {
  const inquiry = parseInquiry(valid);
  assert.equal(inquiry.name, 'Nora');
  assert.equal(inquiry.email, 'nora@lakeside.com');
  assert.equal(inquiry.marketingOptIn, false);
});

test('rejects missing, unknown or non-text answers', () => {
  for (const change of [{ interest: 'hacked' }, { interest: '' }, { timeline: undefined }, { goal: '  ' }, { name: { a: 1 } }]) {
    assert.equal(parseInquiry({ ...valid, ...change }), null);
  }
  assert.equal(parseInquiry(null), null);
});

test('business email: free providers are refused, similar company domains are not', () => {
  for (const email of ['a@gmail.com', 'a@yahoo.co.id', 'a@outlook.com', 'a@proton.me', 'nope']) {
    assert.equal(isBusinessEmail(email), false, email);
  }
  for (const email of ['a@maleoai.com', 'a@mail.company.com', 'a@gmailers.io', 'a@live-events.com']) {
    assert.equal(isBusinessEmail(email), true, email);
  }
});

test('phone contact needs a number and consent', () => {
  const phone = { ...valid, contactByPhone: true };
  assert.equal(parseInquiry(phone), null);
  assert.equal(parseInquiry({ ...phone, whatsapp: '+6281234567' }), null);
  assert.ok(parseInquiry({ ...phone, whatsapp: '+6281234567', phoneConsent: true }));
});

test('triage follows the brief', () => {
  assert.equal(triage({ interest: 'orchestrator', timeline: 'immediately' }), 'Priority');
  assert.equal(triage({ interest: 'other', timeline: 'immediately' }), 'Follow up next');
  assert.equal(triage({ interest: 'geo', timeline: 'within_30_days' }), 'Follow up next');
  assert.equal(triage({ interest: 'geo', timeline: 'exploring' }), 'Low priority');
  assert.equal(triage({ interest: 'business_partnership', timeline: 'exploring' }), 'Partnership');
});
