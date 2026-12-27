import { ChevronDown, UserRound } from 'lucide-react';
import { jsonLd } from '@/lib/site';
import BookDemo from '../BookDemo';
import InquiryButton from '../InquiryButton';

export function Heading({ title, subtitle, dark = false }) {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      <h2 className={`text-balance text-3xl font-extrabold leading-tight tracking-tight md:text-5xl md:leading-[1.1] ${dark ? 'text-white' : 'text-slate-900'}`}>{title}</h2>
      {subtitle && <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{subtitle}</p>}
    </div>
  );
}

// The line that runs through the site: dark nodes are AI work, orange nodes are a person deciding.
export function Trace({ steps, human }) {
  return (
    <ol className="space-y-3">
      {steps.map((step, index) => (
        <li key={step} className="relative flex items-center gap-3 text-[15px] font-medium text-slate-800">
          {index < steps.length - 1 && <span className="absolute left-[0.6875rem] top-6 h-3 w-px bg-slate-400" aria-hidden="true" />}
          <span className={`grid h-6 w-6 flex-none place-items-center rounded-full text-xs font-bold ${index === human ? 'bg-primary text-slate-950' : 'bg-slate-900 text-white'}`} aria-hidden="true">
            {index === human ? <UserRound className="h-3.5 w-3.5" /> : index + 1}
          </span>
          {step}
        </li>
      ))}
    </ol>
  );
}

export function Faq({ title, items }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  return (
    <section className="bg-white py-20 md:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <div className="section-container grid gap-x-16 lg:grid-cols-[2fr_3fr]">
        <Heading title={title} />
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {items.map(({ q, a }) => (
            <details key={q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold text-slate-900 [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown className="h-5 w-5 flex-none text-slate-600 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-slate-700">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ title, body, interest, location }) {
  return (
    <section className="bg-primary py-16 md:py-24">
      <div className="section-container flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-extrabold leading-tight tracking-tight text-slate-950 md:text-5xl md:leading-[1.1]">{title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-950">{body}</p>
        </div>
        <div className="flex flex-none flex-col gap-3 sm:flex-row">
          <BookDemo location={location} className="btn-secondary" />
          <InquiryButton interest={interest} location={location} className="btn-ink" />
        </div>
      </div>
    </section>
  );
}
