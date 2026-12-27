import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, UserRound } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import BookDemo from '@/app/components/BookDemo';
import InquiryButton from '@/app/components/InquiryButton';
import DemoPlayer from '@/app/components/demo/DemoPlayer';
import RoleDemos from '@/app/components/demo/RoleDemos';
import { Approve } from '@/app/components/demo/Scene';
import { Faq, FinalCta, Heading, Trace } from '@/app/components/marketing/Sections';
import { PRODUCTS, SERVICES, TALENT_URL, offeringHref } from '@/lib/offerings';
import { generateOrganizationSchema } from '@/lib/seo-utils';
import { jsonLd, pageMetadata } from '@/lib/site';

export async function generateMetadata({ params }) {
  return pageMetadata((await params).locale, '/', 'home');
}

const CLIENTS = [
  ['Cork Protocol', 'Cork.jpeg'],
  ['MapTrack', 'MapTrack.jpeg'],
  ['Syncorp AI', 'Syncorp.svg'],
  ['Training Notebook', 'TTN.svg'],
  ['WangDataMarket', 'WangDataMarket.svg'],
  ['Atumcell', 'Atumcell.png'],
];

// Which step of each product's flow is done by a person
const HUMAN_STEP = { chat_assistly: 2, orchestrator: 2 };
const PRODUCT_DEMO = { chat_assistly: 'support', orchestrator: 'meeting', private_ai: 'knowledge' };

export default async function Home({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tHero, tDemos, tOffer] = await Promise.all(
    ['home', 'hero', 'demos', 'offerings'].map((namespace) => getTranslations(namespace)),
  );

  const name = (id) => tOffer(`${id}.name`);
  const offerLink = (id, label = name(id)) => (
    <Link href={offeringHref(id, locale)} className="link-arrow">
      {label}
      <ArrowRight className="h-4 w-4 flex-none" aria-hidden="true" />
    </Link>
  );
  const heroScene = tDemos.raw('lead').steps[3].scene;
  const paths = t.raw('solutions.paths');
  const security = t.raw('security.columns');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(generateOrganizationSchema())} />

      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <div className="section-container relative z-10 flex flex-col justify-center pb-8 pt-28 xl:min-h-[min(100svh,54rem)] xl:pb-16">
          <div className="max-w-xl">
            <p className="font-semibold text-orange-300">{tHero('eyebrow')}</p>
            <h1 className="mt-4 text-balance text-[2.5rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl xl:leading-[1.05]">{tHero('title')}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200">{tHero('subtitle')}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <BookDemo location="hero" />
              <InquiryButton location="hero" />
            </div>
          </div>
        </div>
        {/* The hand from the Maleo AI artwork holds out a draft; a person approves it. */}
        <div role="img" aria-label={tHero('visual')} className="relative h-[37rem] sm:h-[33rem] xl:absolute xl:inset-y-0 xl:right-[-16.5rem] xl:h-auto xl:aspect-[3/2]">
          <div className="absolute left-1/2 -translate-x-[42.5%] h-full aspect-[3/2] xl:left-0 xl:translate-x-0" aria-hidden="true">
            <Image src="/assets/robot-background.jpeg" alt="" fill priority sizes="(min-width: 1280px) 80rem, 44rem" className="hero-fade object-cover" />
            <div className="absolute bottom-[46%] left-[42.5%] w-[min(21.5rem,calc(100vw-2rem))] -translate-x-1/2 sm:w-[23rem]">
              <Approve {...heroScene} labels={{ edit: tDemos('edit'), waiting: tDemos('waiting') }} />
            </div>
          </div>
        </div>
      </section>

      <section id="demo" className="bg-slate-50 py-20 md:py-28">
        <div className="section-container">
          <Heading title={t('demo.title')} subtitle={t('demo.subtitle')} />
          <RoleDemos />
          <p className="mt-14 max-w-2xl text-lg font-semibold text-slate-900">{t('demo.also')}</p>
          <dl className="mt-6 grid gap-x-10 gap-y-6 border-t border-slate-300 pt-6 md:grid-cols-3">
            {t.raw('demo.secondary').map((item) => (
              <div key={item.t}>
                <dt className="font-bold text-slate-900">{item.t}</dt>
                <dd className="mt-1 leading-relaxed text-slate-600">{item.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="solutions" className="bg-white py-20 md:py-28">
        <div className="section-container">
          <Heading title={t('solutions.title')} />
          <div className="grid gap-5 lg:grid-cols-2">
            {paths.map((path, index) => {
              const dark = index === 1;
              return (
                <article key={path.t} className={`flex flex-col rounded-3xl p-6 sm:p-10 ${dark ? 'bg-slate-950 text-white' : 'bg-orange-50 text-slate-900'}`}>
                  <h3 className="text-2xl font-extrabold tracking-tight">{path.t}</h3>
                  <p className={`mt-3 text-lg leading-relaxed ${dark ? 'text-slate-200' : 'text-slate-700'}`}>{path.d}</p>
                  <ul className="mt-6 space-y-3">
                    {path.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check className={`mt-1 h-4 w-4 flex-none ${dark ? 'text-blue-300' : 'text-blue-700'}`} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className={`mt-auto flex flex-col items-start gap-1 pt-8 ${dark ? '[&_a]:text-orange-300' : ''}`}>
                    {path.links.map((id) => <div key={id}>{offerLink(id)}</div>)}
                  </div>
                </article>
              );
            })}
          </div>

          <h3 className="mb-5 mt-20 text-2xl font-extrabold tracking-tight text-slate-900">{t('solutions.functionTitle')}</h3>
          <table className="block w-full text-left md:table">
            <thead className="hidden md:table-header-group">
              <tr className="border-b border-slate-900 text-sm text-slate-600">
                {t.raw('solutions.functionHead').map((label) => <th key={label} scope="col" className="py-3 pr-6 font-semibold">{label}</th>)}
              </tr>
            </thead>
            <tbody className="block md:table-row-group">
              {t.raw('solutions.functions').map((row) => {
                const [, ai, team, start] = t.raw('solutions.functionHead');
                const cell = 'block py-1.5 leading-relaxed text-slate-700 before:block before:text-sm before:text-slate-600 before:content-[attr(data-label)] md:table-cell md:py-5 md:pr-6 md:align-top md:before:hidden';
                return (
                  <tr key={row.t} className="block border-b border-slate-200 py-5 md:table-row md:py-0">
                    <th scope="row" className="block pb-1 text-lg font-bold text-slate-900 md:table-cell md:py-5 md:pr-6 md:align-top md:text-base">{row.t}</th>
                    <td data-label={ai} className={cell}>{row.a}</td>
                    <td data-label={team} className={cell}>{row.b}</td>
                    <td data-label={start} className={cell}>{offerLink(row.link)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <h3 className="mb-5 mt-20 text-2xl font-extrabold tracking-tight text-slate-900">{t('solutions.industryTitle')}</h3>
          <div className="grid gap-5 lg:grid-cols-2">
            {t.raw('solutions.industries').map((item) => (
              <article key={item.t} className="grid gap-6 rounded-3xl border border-slate-200 p-6 sm:grid-cols-[3fr_2fr] sm:p-8">
                <div>
                  <h4 className="text-xl font-bold leading-snug text-slate-900">{item.t}</h4>
                  <p className="mb-5 mt-3 leading-relaxed text-slate-600">{item.d}</p>
                  {offerLink(item.link, t('solutions.more', { name: name(item.link) }))}
                </div>
                <div className="self-center"><Trace steps={item.flow} /></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-we-work" className="bg-slate-50 py-20 md:py-28">
        <div className="section-container">
          <Heading title={t('process.title')} subtitle={t('process.subtitle')} />
          <ol className="lg:grid lg:grid-cols-5 lg:gap-6">
            {t.raw('process.steps').map((step, index, steps) => (
              <li key={step.t} className="relative flex gap-5 pb-9 last:pb-0 lg:block lg:pb-0">
                {index < steps.length - 1 && <span className="absolute left-5 top-10 h-[calc(100%-2.5rem)] w-px bg-slate-400 lg:left-10 lg:top-5 lg:h-px lg:w-[calc(100%-1rem)]" aria-hidden="true" />}
                <span className={`relative grid h-10 w-10 flex-none place-items-center rounded-full font-bold ${step.human ? 'bg-primary text-slate-950' : 'bg-slate-900 text-white'}`} aria-hidden="true">
                  {step.human ? <UserRound className="h-5 w-5" /> : index + 1}
                </span>
                <div className="lg:mt-5">
                  <h3 className="text-lg font-bold leading-snug text-slate-900">{step.t}</h3>
                  {step.human && <p className="mt-1 text-sm font-bold text-orange-700">{t('process.approval')}</p>}
                  <p className="mt-2 leading-relaxed text-slate-600">{step.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="products" className="bg-white py-20 md:py-28">
        <div className="section-container">
          <Heading title={t('products.title')} subtitle={t('products.subtitle')} />
          <div className="space-y-16 lg:space-y-24">
            {PRODUCTS.map(({ id }, index) => {
              const item = t.raw('products.items')[id];
              return (
                <article key={id} className={`grid items-center gap-8 lg:gap-14 ${index % 2 ? 'lg:grid-cols-[3fr_2fr]' : 'lg:grid-cols-[2fr_3fr]'}`}>
                  <div className={index % 2 ? 'lg:order-last' : ''}>
                    <h3 className="text-balance text-3xl font-extrabold leading-tight tracking-tight text-slate-900">{name(id)}</h3>
                    <p className="mt-2 font-semibold text-slate-700">{tOffer(`${id}.desc`)}</p>
                    <p className="mb-6 mt-4 leading-relaxed text-slate-600">{item.d}</p>
                    <Trace steps={item.flow} human={HUMAN_STEP[id]} />
                    <p className="mb-2 mt-6 border-t border-slate-200 pt-5 font-bold text-slate-900">{item.price}</p>
                    {offerLink(id, t('products.link', { name: name(id) }))}
                  </div>
                  <DemoPlayer compact id={PRODUCT_DEMO[id]} title={name(id)} />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="security" className="bg-slate-950 py-20 text-white md:py-28">
        <div className="section-container">
          <Heading dark title={t('security.title')} subtitle={t('security.body')} />
          <h3 className="text-lg font-bold">{t('security.boardTitle')}</h3>
          <p className="mb-6 mt-1 text-slate-300">{t('security.boardNote')}</p>
          <div className="grid gap-px overflow-hidden rounded-3xl bg-slate-700 md:grid-cols-3">
            {security.map((column) => (
              <div key={column.t} className={`p-6 sm:p-8 ${column.human ? 'bg-primary text-slate-950' : 'bg-slate-900'}`}>
                <h4 className="text-xl font-extrabold tracking-tight">{column.t}</h4>
                <ul className={`mt-5 divide-y ${column.human ? 'divide-slate-950/20' : 'divide-slate-700'}`}>
                  {column.items.map((item) => <li key={item} className="py-3 leading-snug">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="proof" className="bg-white py-20 md:py-28">
        <div className="section-container">
          <Heading title={t('proof.title')} subtitle={t('proof.subtitle')} />
          <ul className="mb-14 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {CLIENTS.map(([client, file]) => (
              <li key={client} className="relative h-16">
                <Image src={`/assets/companies/${file}`} alt={client} fill sizes="200px" className="object-contain" />
              </li>
            ))}
          </ul>
          <div className="grid gap-5 lg:grid-cols-2">
            {t.raw('proof.quotes').map((quote, index) => (
              <figure key={quote.name} className="flex flex-col rounded-3xl bg-slate-50 p-6 sm:p-10">
                <p className="mb-5 text-sm font-bold text-blue-800">{t('proof.scope', { scope: quote.scope })}</p>
                <blockquote className="leading-relaxed text-slate-800">“{quote.text}”</blockquote>
                <figcaption className="mt-auto flex items-center gap-4 pt-7">
                  <Image src={quote.photo} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
                  <span>
                    <span className="block font-bold text-slate-900">{quote.name}</span>
                    <span className="block text-sm text-slate-600">
                      {t.rich(`proof.quotes.${index}.title`, {
                        link: (text) => <a href="https://www.maptrack.com" target="_blank" rel="noopener" className="text-orange-700 underline underline-offset-4">{text}</a>,
                      })}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <Link href={`/${locale}/portfolio/`} className="link-arrow mt-8">
            {t('proof.portfolio')}<ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="services" className="bg-slate-50 py-20 md:py-28">
        <div className="section-container">
          <Heading title={t('services.title')} subtitle={t('services.subtitle')} />
          <ul className="grid gap-x-12 border-t border-slate-300 md:grid-cols-2">
            {SERVICES.map(({ id }) => (
              <li key={id} className="border-b border-slate-300">
                <Link href={offeringHref(id, locale)} className="group flex h-full items-start justify-between gap-4 py-6">
                  <span>
                    <span className="block text-xl font-bold text-slate-900 group-hover:text-orange-700">{name(id)}</span>
                    <span className="mt-1.5 block leading-relaxed text-slate-600">{tOffer(`${id}.desc`)}</span>
                  </span>
                  <ArrowRight className="mt-1.5 h-5 w-5 flex-none text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-orange-700" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="partners" className="bg-white py-20 md:py-28">
        <div className="section-container">
          <Heading title={t('partners.title')} />
          <div className="grid gap-5 lg:grid-cols-2">
            <article className="flex flex-col items-start rounded-3xl bg-slate-950 p-6 text-white sm:p-10">
              <h3 className="font-bold text-orange-300">{t('partners.business.t')}</h3>
              <p className="mt-3 text-balance text-2xl font-extrabold leading-snug tracking-tight">{t('partners.business.lead')}</p>
              <p className="mb-8 mt-4 leading-relaxed text-slate-300">{t('partners.business.d')}</p>
              <InquiryButton interest="business_partnership" location="partners" className="btn-primary mt-auto">{t('partners.business.cta')}</InquiryButton>
            </article>
            <article className="flex flex-col items-start rounded-3xl border border-slate-300 p-6 sm:p-10">
              <h3 className="font-bold text-orange-700">{t('partners.talent.t')}</h3>
              <p className="mt-3 text-balance text-2xl font-extrabold leading-snug tracking-tight text-slate-900">{t('partners.talent.lead')}</p>
              <ul className="mb-8 mt-5 flex flex-wrap gap-2">
                {t.raw('partners.talent.roles').map((role) => <li key={role} className="rounded-full bg-slate-100 px-3.5 py-1.5 text-sm font-medium text-slate-800">{role}</li>)}
              </ul>
              <a href={TALENT_URL} target="_blank" rel="noopener noreferrer" className="btn-ink mt-auto">{t('partners.talent.cta')}</a>
            </article>
          </div>
        </div>
      </section>

      <Faq title={t('faqTitle')} items={t.raw('faq')} />
      <FinalCta title={t('final.title')} body={t('final.body')} location="final_cta" />
    </>
  );
}
