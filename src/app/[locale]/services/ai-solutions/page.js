import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import BookDemo from '@/app/components/BookDemo';
import InquiryButton from '@/app/components/InquiryButton';
import { FinalCta, Heading } from '@/app/components/marketing/Sections';
import { pageMetadata } from '@/lib/site';

export async function generateMetadata({ params }) {
  return pageMetadata((await params).locale, '/services/ai-solutions/', 'ai_implementation');
}

export default async function AIImplementation({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tOffer, tCustom, tHome] = await Promise.all(
    ['implementation', 'offerings', 'aiSolutions', 'home'].map((namespace) => getTranslations(namespace)),
  );

  return (
    <div>
      <section className="bg-slate-950 pb-20 pt-32 text-white md:pb-28 md:pt-40">
        <div className="section-container">
          <h1 className="max-w-4xl text-balance text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl">{t('h1')}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200">{t('sub')}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookDemo location="service_ai_implementation" />
            <InquiryButton interest="ai_implementation" location="service_ai_implementation" />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="section-container">
          <Heading title={t('scopeTitle')} />
          <dl className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {t.raw('scope').map((item) => (
              <div key={item.t} className="border-t-2 border-slate-900 pt-5">
                <dt className="text-xl font-bold text-slate-900">{item.t}</dt>
                <dd className="mt-2 leading-relaxed text-slate-600">{item.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="bg-slate-50 py-10 md:py-16">
        {Object.entries(t.raw('roles')).map(([id, role]) => {
          const name = tOffer(`${id}.name`);
          return (
            <section key={id} id={id} className="section-container scroll-mt-24 py-8">
              <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 lg:grid-cols-2 lg:gap-16">
                <div>
                  <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">{name}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-slate-700">{role.d}</p>
                </div>
                <div>
                  <ul className="mb-8 space-y-3">
                    {role.items.map((item) => (
                      <li key={item} className="flex gap-3 leading-relaxed text-slate-800">
                        <Check className="mt-1 h-5 w-5 flex-none text-blue-700" aria-hidden="true" />{item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <InquiryButton interest={id} location={`service_${id}`} className="btn-ink">{t('ask', { name })}</InquiryButton>
                    {id === 'ai_sales_agent' && (
                      <Link href={`/${locale}/#demo`} className="link-arrow">{t('seeDemo')}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="bg-white py-20 md:py-28">
        <div className="section-container">
          <Heading title={t('customTitle')} subtitle={t('customBody')} />
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {['aiDev1', 'aiDev2', 'aiDev3', 'ml1', 'ml2', 'ml3'].map((key) => (
              <div key={key}>
                <dt className="font-bold text-slate-900">{tCustom(`${key}Title`)}</dt>
                <dd className="mt-1.5 leading-relaxed text-slate-600">{tCustom(`${key}Desc`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FinalCta title={tHome('final.title')} body={tHome('final.body')} interest="ai_implementation" location="service_ai_implementation_final" />
    </div>
  );
}
