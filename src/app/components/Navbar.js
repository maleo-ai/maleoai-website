"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { capture, trackEvent } from "@/lib/analytics";
import { languagePath } from "@/lib/languages";
import { PRODUCTS, SERVICES, offeringHref } from "@/lib/offerings";
import BookDemo from "./BookDemo";

const LANGUAGES = [
  { code: 'en', flag: '🇬🇧', name: 'English' },
  { code: 'id', flag: '🇮🇩', name: 'Bahasa Indonesia' },
];

// Pages that open with a dark hero, where the bar starts transparent
const DARK_HERO = /^\/(en|id)\/?($|products\/|services\/ai-solutions)/;

const Navbar = () => {
  const pathname = usePathname();
  const t = useTranslations('nav');
  const tOffer = useTranslations('offerings');
  const locale = useLocale();
  const [open, setOpen] = useState(null); // products, services, language or null
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef(null);
  const mobileRef = useRef(null);
  const menuButtonRef = useRef(null);

  const onDark = DARK_HERO.test(pathname) && !isScrolled;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const closeOutside = (event) => {
      if (!navRef.current.contains(event.target)) setOpen(null);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(null);
    };
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const opener = menuButtonRef.current;
    mobileRef.current.querySelector('button').focus();
    document.documentElement.style.overflow = 'hidden';
    const closeOnEscape = (event) => event.key === 'Escape' && setIsMobileMenuOpen(false);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.documentElement.style.overflow = '';
      document.removeEventListener("keydown", closeOnEscape);
      opener?.focus({ preventScroll: true });
    };
  }, [isMobileMenuOpen]);

  // Also covers links to a section of the page that is already open
  const closeMenus = () => {
    setOpen(null);
    setIsMobileMenuOpen(false);
  };

  // The menus only open in the browser, so window is there. Campaign tags and the open section come along.
  const languageLink = (code, placement) => ({
    href: languagePath(pathname, code) + window.location.search + window.location.hash,
    hrefLang: code,
    lang: code,
    'aria-current': code === locale ? 'true' : undefined,
    onClick: () => {
      closeMenus();
      if (code === locale) return;
      const change = { from: locale, to: code, placement };
      trackEvent('language_switch', change);
      capture('language_switch', change);
    },
  });
  const page = (path) => `/${locale}${path}`;
  const isActive = (path) => !path.includes('#') && pathname.startsWith(page(path).replace(/\/$/, ''));

  const groups = { products: PRODUCTS, services: SERVICES };
  const links = [
    { key: 'portfolio', href: '/portfolio/' },
    { key: 'about', href: '/about/' },
    { key: 'insights', href: '/insights/' },
  ];

  const itemClass = (active) =>
    `flex items-center gap-1 rounded-full px-3 py-2 text-[15px] font-medium transition-colors xl:px-4 ${
      onDark
        ? `text-white hover:bg-white/10 ${active ? 'bg-white/15' : ''}`
        : `hover:bg-slate-100 ${active ? 'bg-slate-100 text-slate-950' : 'text-slate-700 hover:text-slate-950'}`
    }`;

  const chevron = (name) => (
    <ChevronDown className={`h-4 w-4 transition-transform ${open === name ? "rotate-180" : ""}`} aria-hidden="true" />
  );

  const dropdown = (name) => (
    <div className="relative">
      <button type="button" aria-expanded={open === name} onClick={() => setOpen(open === name ? null : name)} className={itemClass(isActive(`/${name}/`))}>
        {t(name)}
        {chevron(name)}
      </button>
      {open === name && (
        <div className={`absolute top-full mt-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl ${name === 'services' ? 'left-1/2 grid w-[44rem] -translate-x-1/2 grid-cols-2' : 'left-0 w-96'}`}>
          {groups[name].map(({ id }) => (
            <Link key={id} href={offeringHref(id, locale)} onClick={closeMenus} className="block rounded-xl px-4 py-3 hover:bg-orange-50">
              <span className="block font-bold text-slate-900">{tOffer(`${id}.name`)}</span>
              <span className="mt-0.5 block text-sm leading-snug text-slate-600">{tOffer(`${id}.desc`)}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );

  const mobileLink = "block rounded-xl px-3 py-3 font-semibold text-slate-900 hover:bg-slate-100";

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${onDark ? "bg-transparent" : "bg-white shadow-sm shadow-slate-900/10"}`}
      >
        <div className="section-container flex h-[4.5rem] items-center justify-between gap-3 lg:h-20">
          <Link href={page('/')} onClick={closeMenus} className="flex items-center gap-2.5" aria-label="Maleo AI">
            <Image src="/assets/maleo-mark.png" alt="" width={50} height={40} className={`h-10 w-auto rounded-lg px-1.5 py-0.5 ${onDark ? "bg-white" : ""}`} priority />
            <span className={`text-lg font-bold tracking-tight sm:text-xl ${onDark ? "text-white" : "text-slate-900"}`}>
              Maleo<span className="text-orange-500">.</span>AI
            </span>
          </Link>

          <div className="hidden items-center lg:flex">
            {dropdown('products')}
            <Link href={page('/#solutions')} onClick={closeMenus} className={itemClass(false)}>{t('solutions')}</Link>
            {dropdown('services')}
            {links.map(({ key, href }) => (
              <Link key={key} href={page(href)} onClick={closeMenus} aria-current={isActive(href) ? 'page' : undefined} className={itemClass(isActive(href))}>
                {t(key)}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="relative hidden lg:block">
              <button type="button" aria-expanded={open === 'language'} aria-label={`${locale.toUpperCase()}, ${t('language')}`} onClick={() => setOpen(open === 'language' ? null : 'language')} className={itemClass(false)}>
                {locale.toUpperCase()}
                {chevron('language')}
              </button>
              {open === 'language' && (
                <div className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl">
                  {LANGUAGES.map(({ code, flag, name }) => (
                    <Link key={code} {...languageLink(code, 'navbar')} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 font-medium text-slate-900 hover:bg-slate-100 ${code === locale ? 'bg-orange-50' : ''}`}>
                      <span aria-hidden="true">{flag}</span>{name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <BookDemo location="navbar" className="btn-primary !min-h-11 !px-4 !py-2 text-sm sm:!px-5 sm:text-[15px]" />
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={t('openMenu')}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(true)}
              className={`-mr-2 rounded-lg p-2.5 lg:hidden ${onDark ? "text-white hover:bg-white/10" : "text-slate-900 hover:bg-slate-100"}`}
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-950/60" onClick={() => setIsMobileMenuOpen(false)} />
          <div ref={mobileRef} role="dialog" aria-modal="true" aria-label={t('menu')} className="absolute inset-y-0 right-0 flex w-[min(22rem,100%)] flex-col bg-white shadow-2xl">
            <div className="flex h-[4.5rem] flex-none items-center justify-between border-b border-slate-200 px-5">
              <span className="text-lg font-bold text-slate-900">{t('menu')}</span>
              <button type="button" aria-label={t('closeMenu')} onClick={() => setIsMobileMenuOpen(false)} className="-mr-2 rounded-lg p-2.5 text-slate-900 hover:bg-slate-100">
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3">
              {['products', 'services'].map((name) => (
                <details key={name} open={name === 'products'} className="group">
                  <summary className={`${mobileLink} flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden`}>
                    {t(name)}
                    <ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <div className="mb-2 ml-3 border-l border-slate-300 pl-2">
                    {groups[name].map(({ id }) => (
                      <Link key={id} href={offeringHref(id, locale)} onClick={closeMenus} className="block rounded-lg px-3 py-2.5 leading-snug text-slate-700 hover:bg-slate-100">
                        {tOffer(`${id}.name`)}
                      </Link>
                    ))}
                  </div>
                </details>
              ))}
              {[{ key: 'solutions', href: '/#solutions' }, { key: 'partners', href: '/#partners' }, ...links, { key: 'contact', href: '/contact/' }].map(({ key, href }) => (
                <Link key={key} href={page(href)} onClick={closeMenus} className={mobileLink}>{t(key)}</Link>
              ))}
            </div>

            <div className="flex-none space-y-3 border-t border-slate-200 p-4">
              <div className="grid grid-cols-2 gap-2">
                {LANGUAGES.map(({ code, flag, name }) => (
                  <Link key={code} {...languageLink(code, 'mobile_menu')} className={`flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-1 py-2.5 text-[13px] font-semibold ${code === locale ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-800'}`}>
                    <span aria-hidden="true">{flag}</span>{name}
                  </Link>
                ))}
              </div>
              <BookDemo location="mobile_menu" className="btn-primary w-full" />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
