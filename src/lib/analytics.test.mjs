import assert from 'node:assert/strict';
import test from 'node:test';
import { capture, connectPostHog, holdEvents } from './analytics.js';

test('clicks wait for PostHog only after consent, and a rejection drops them', () => {
  const sent = [];
  capture('before_consent');
  holdEvents(true);
  capture('rejected_click');
  holdEvents(false);
  holdEvents(true);
  capture('early_click', { placement: 'hero' });
  holdEvents(true); // a second consent call keeps what is waiting
  connectPostHog({ capture: (event, properties, options) => sent.push([event, properties, options.send_instantly]) });
  capture('later_click', { placement: 'footer' });
  assert.deepEqual(sent, [['early_click', { placement: 'hero' }, true], ['later_click', { placement: 'footer' }, true]]);
});
