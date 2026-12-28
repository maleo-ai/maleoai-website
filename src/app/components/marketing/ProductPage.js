import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PRODUCTS, offeringHref } from '@/lib/offerings';
import { SITE_URL } from '@/lib/seo-utils';
import { jsonLd } from '@/lib/site';
import BookDemo from '../BookDemo';
import DemoPlayer from '../demo/DemoPlayer';
import InquiryButton from '../InquiryButton';
import { Faq, FinalCta, Heading } from './Sections';

export default async function ProductPage({ id, locale }) {
  setRequestLocale(locale);
  const [t, tOffer, tHome, tMeta] = await Promise.all(
    ['product', 'offerings', 'home', 'meta'].map((namespace) => getTranslations(namespace)),
  );
  const product = t.raw(id);
  const name = tOffer(`${id}.name`);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description: tMeta(`${id}.description`),
    url: `${SITE_URL}${offeringHref(id, locale)}`,
    provider: { '@type': 'Organization', name: 'Maleo AI', url: SITE_URL },
  };

  // One wrapping element: Next.js scrolls to a page's first element, and picks the wrong one in a list of sections
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />

      <section className="bg-slate-950 pb-40 pt-32 text-white md:pb-56 md:pt-40">
        <div className="section-container">
          {product.walkthrough && <p className="mb-4 font-semibold text-orange-300">{name}</p>}
          <h1 className="max-w-4xl text-balance text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl md:leading-[1.05]">{product.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200">{product.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookDemo location={`product_${id}`} />
            {product.walkthrough
              ? <a href="#walkthrough" className="btn-secondary">{product.walkthrough}</a>
              : <InquiryButton interest={id} location={`product_${id}`} />}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 pb-20 md:pb-28">
        <div className="section-container">
          <h2 className="sr-only">{t('demoTitle')}</h2>
          <div id="walkthrough" className="relative scroll-mt-24 -top-24 -mb-8 md:-top-36 md:-mb-20"><DemoPlayer id={product.demo} title={name} /></div>
          {product.story ? <Heading title={product.story.t} subtitle={product.story.d} /> : <Heading title={t('how')} />}
          <dl className="border-t border-slate-300">
            {Object.entries(product.facts).map(([key, text]) => (
              <div key={key} className="grid gap-1 border-b border-slate-300 py-5 md:grid-cols-[1fr_2.5fr] md:gap-8">
                <dt className={`font-bold ${key === 'approval' ? 'text-orange-700' : 'text-slate-900'}`}>{t(`facts.${key}`)}</dt>
                <dd className="text-lg leading-relaxed text-slate-700">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {product.examples && (
        <section className="bg-white pt-20 md:pt-28">
          <div className="section-container">
            <Heading title={product.examples.t} />
            <div className="grid gap-10 lg:grid-cols-3">
              {product.examples.items.map((item) => (
                <article key={item.t} className="border-t-2 border-slate-900 pt-5">
                  <h3 className="text-xl font-bold text-slate-900">{item.t}</h3>
                  <p className="mb-3 mt-2 leading-relaxed text-slate-600">{item.d}</p>
                  {item.link && <Link href={offeringHref(item.link, locale)} className="link-arrow">{tOffer(`${item.link}.name`)}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {product.rules && (
        <section className="bg-white pt-20 md:pt-28">
          <div className="section-container">
            <div className="grid gap-8 rounded-3xl bg-slate-950 p-6 text-white sm:p-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">{product.rules.t}</h2>
                <p className="mt-4 leading-relaxed text-slate-200">{product.rules.d}</p>
                <Link href={offeringHref('ai_implementation', locale)} className="link-arrow mt-6 !text-orange-300">{product.rules.link}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
              <div>
                <ul className="divide-y divide-slate-700 border-y border-slate-700">
                  {product.rules.items.map((item) => <li key={item} className="py-3.5 text-lg">{item}</li>)}
                </ul>
                <p className="mt-5 leading-relaxed text-slate-300">{product.rules.note}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="bg-white py-20 md:py-28">
        <div className="section-container grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">{t('fitTitle')}</h2>
            <ul className="mt-6 space-y-4">
              {product.fit.map((item) => (
                <li key={item} className="flex gap-3 text-lg leading-relaxed text-slate-700">
                  <Check className="mt-1.5 h-5 w-5 flex-none text-blue-700" aria-hidden="true" />{item}
                </li>
              ))}
            </ul>
          </div>
          <div id="pricing" className="rounded-3xl border-2 border-slate-900 p-6 sm:p-10">
            <h2 className="font-bold text-slate-600">{t('pricingTitle')}</h2>
            <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">{product.price}</p>
            <p className="mt-4 leading-relaxed text-slate-700">{product.priceBody}</p>
            <p className="mt-6 text-sm font-bold text-slate-900">{t('factorsTitle')}</p>
            <ul className="mb-8 mt-3 flex flex-wrap gap-2">
              {product.factors.map((factor) => <li key={factor} className="rounded-full bg-slate-100 px-3.5 py-1.5 text-sm font-medium text-slate-800">{factor}</li>)}
            </ul>
            <InquiryButton interest={id} location={`pricing_${id}`} className="btn-primary w-full">{product.priceCta}</InquiryButton>
          </div>
        </div>
      </section>

      <Faq title={t('faqTitle')} items={product.faq} />

      <section className="bg-slate-50 py-16 md:py-20">
        <div className="section-container">
          <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-slate-900">{t('otherTitle')}</h2>
          <ul className="grid gap-5 md:grid-cols-2">
            {PRODUCTS.filter((other) => other.id !== id).map((other) => (
              <li key={other.id}>
                <Link href={offeringHref(other.id, locale)} className="group flex h-full items-center justify-between gap-4 rounded-3xl border border-slate-300 bg-white p-6 transition-colors hover:border-slate-900">
                  <span>
                    <span className="block text-xl font-bold text-slate-900">{tOffer(`${other.id}.name`)}</span>
                    <span className="mt-1 block text-slate-600">{tOffer(`${other.id}.desc`)}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 flex-none text-slate-600 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta title={product.final?.title ?? tHome('final.title')} body={product.final?.body ?? tHome('final.body')} interest={id} location={`product_${id}_final`} />
    </div>
  );
}
