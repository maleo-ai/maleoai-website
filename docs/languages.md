# Languages

English (`/en/`) is the default. Indonesian is at `/id/`. A visitor chooses the language; the website never guesses it.

- Texts are in `messages/en.json` and `messages/id.json`. Portfolio page texts are in `portfolio/portfolioData.js`, the privacy policy in `privacy/page.js`.
- `node --test src/lib/languages.test.mjs` fails when a text is missing in one language or a dash separates two sentences.
- An article is shown only in the language it is written in. When you publish its translation, add both slugs to `ARTICLE_PAIRS` in `src/lib/languages.js`.

## Glossary

| English | Indonesian |
| --- | --- |
| Product names (Chat Assistly AI, AI Employee Agent Orchestrator, Private AI Platform for Enterprise) | not translated |
| AI employee, AI agent, workflow, follow-up, draft, dashboard | not translated |
| Book a Demo | Jadwalkan Demo |
| Discuss Your Project | Diskusikan Proyek Anda |
| Insights | Wawasan |
| automation | otomasi |
| enquiry | pertanyaan |
| approval | persetujuan |
| you, your | Anda |
