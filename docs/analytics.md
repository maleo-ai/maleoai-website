# Analytics: events and where they go

Tracking starts only after a visitor accepts cookies, only on maleoai.com, and never on admin pages (`src/lib/consent.js`).
Previews and local copies send nothing. PostHog is loaded once and stays loaded while a visitor moves between pages and languages.

Do not replace the PostHog token in `consent.js` with one from another project: the visit history belongs to that token's project.

| What happens | PostHog event | Google Analytics event | Properties in PostHog |
| --- | --- | --- | --- |
| A page is opened | `$pageview`, one per page | `page_view` | |
| Language changed | `language_switch` | `language_switch` | `from`, `to`, `placement` |
| Book a Demo clicked | `book_demo_click` | `cta_click` (`cta_name: book_demo`) | `placement` |
| Discuss Your Project or Discuss a Partnership clicked | `discuss_project_click` | `cta_click` (`discuss_project`) | `placement`, `product` |
| Project form received by our server | `project_inquiry_submitted` | `form_submit_success` | `product`, `timeline`, `placement` |
| Project form failed | `project_inquiry_failed` | `form_submit_error` | `product`, `timeline`, `placement` |
| Apply to Partner clicked (opens Tally) | `partnership_apply_click` | `cta_click` (`partnership_apply`) | `placement` |
| Article shared on WhatsApp | `whatsapp_click` | `cta_click` (`whatsapp`) | `placement` |

- Google Analytics keeps the event names it already had, so its history stays comparable.
- Every PostHog event also has `locale` (`en` or `id`), the page path, the device, the country, and the campaign tags (`utm_*`) the visitor arrived with.
- Our own events are sent at once (`send_instantly`). Most of these links open a new tab, and events that wait for PostHog's 3 second batch can get stuck in the old one.
- Automated browsers count as bots, so PostHog drops their events. A browser test has to hide `navigator.webdriver` and must never send to the real project.
- `book_demo_click` is a click, not a booked meeting. Bookings are only visible in Google Calendar.
- Names, emails, phone numbers and free text never go into an event. Form fields are masked in session recordings.
- Web vitals are switched on in the PostHog project. Error tracking is switched off there.
