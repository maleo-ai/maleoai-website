// Run: node --test src/lib/languages.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { articleLanguage, languagePath } from './languages.js';

test('switching language keeps the visitor on the same page', () => {
  assert.equal(languagePath('/en/', 'id'), '/id/');
  assert.equal(languagePath('/en', 'id'), '/id/');
  assert.equal(languagePath('/id/products/private-ai-platform/', 'en'), '/en/products/private-ai-platform/');
  assert.equal(languagePath('/en/insights/', 'id'), '/id/insights/');
});

test('articles switch to their translation, or to the list when there is none', () => {
  assert.equal(languagePath('/en/insights/ai-implementation-in-companies/', 'id'), '/id/insights/implementasi-ai-di-perusahaan/');
  assert.equal(languagePath('/id/insights/implementasi-ai-di-perusahaan/', 'en'), '/en/insights/ai-implementation-in-companies/');
  assert.equal(languagePath('/id/insights/machine-learning-untuk-prediksi-penjualan/', 'en'), '/en/insights/');
  assert.equal(languagePath('/id/insights/category/machine-learning/', 'en'), '/en/insights/');
});

test('recognises the language of an article', () => {
  assert.equal(articleLanguage('Cara membuat chatbot AI untuk customer service yang efektif dan cepat'), 'id');
  assert.equal(articleLanguage('A strategic approach for Indonesian businesses, with the steps and the costs'), 'en');
});

test('both languages have the same texts, and no dash is used between sentences', () => {
  const flat = (value, path = '') =>
    value && typeof value === 'object' ? Object.entries(value).flatMap(([key, child]) => flat(child, `${path}.${key}`)) : [[path, value]];
  const [en, id] = ['en', 'id'].map((code) => flat(JSON.parse(readFileSync(new URL(`../../messages/${code}.json`, import.meta.url)))));
  assert.deepEqual(en.map(([path]) => path).sort(), id.map(([path]) => path).sort());
  for (const [path, value] of [...en, ...id]) {
    if (typeof value === 'string' && !value.startsWith('/assets/')) assert.doesNotMatch(value, /[—–]| - /, path);
  }
});
