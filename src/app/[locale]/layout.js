import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { Plus_Jakarta_Sans } from "next/font/google";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import CookieBanner from "../components/CookieBanner";
import "../globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export function generateStaticParams() {
  return [
    { locale: 'en' },
    { locale: 'id' }
  ];
}

export const dynamic = 'force-static';

// Previews and local copies stay out of search results. Pages set their own title and description.
export const metadata =
  process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development'
    ? { robots: { index: false, follow: false } }
    : {};

export default async function LocaleLayout({ children, params }) {
  const locale = (await params).locale;

  // Required for static generation with next-intl
  setRequestLocale(locale);

  // Load messages for this locale
  let messages = {};
  try {
    messages = await getMessages();
  } catch (e) {
    messages = {};
  }

  return (
    <html lang={locale} className={plusJakartaSans.variable} suppressHydrationWarning>
      <body className={`${plusJakartaSans.className} antialiased`} suppressHydrationWarning>
        <NextIntlClientProvider messages={messages} locale={locale}>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CookieBanner />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
