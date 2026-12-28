import { setRequestLocale } from 'next-intl/server';
import { languageAlternates, localizedUrl } from '@/lib/site';

// Kept here, not in messages/*.json, because those are sent to the browser on every page.
const policy = {
  id: {
    title: 'Kebijakan Privasi',
    description: 'Data apa yang dikumpulkan Maleo AI, untuk apa, berapa lama disimpan, dan hak Anda.',
    effective: 'Berlaku sejak 28 Desember 2026',
    sections: [
      {
        title: 'Siapa kami',
        text: 'Website ini dikelola oleh CV Indo Tekno Digi (Maleo AI), Jl. Kayu Manis, Canggu, Bali 80351. Pertanyaan soal data: connect@maleoai.com.',
      },
      {
        title: 'Data yang kami kumpulkan',
        items: [
          ['Dari formulir:', 'nama, email bisnis, perusahaan, nomor telepon atau WhatsApp jika Anda mengisinya, produk atau layanan yang Anda minati, apa yang ingin Anda capai, rencana waktu mulai, cara Anda ingin dihubungi, pilihan menerima kabar dari kami, serta halaman tempat Anda mengirimnya dan halaman sebelumnya. Kode negara nomor WhatsApp diisi otomatis dari perkiraan negara Anda, yang tidak kami simpan.'],
          ['Dari kunjungan, hanya jika Anda menerima cookie:', 'halaman yang dibuka, bahasa yang dipilih, halaman atau kampanye asal Anda, klik, scroll, produk dan rencana waktu mulai yang dipilih di formulir, jenis perangkat, perkiraan lokasi, dan rekaman tampilan halaman. Isi formulir disamarkan di rekaman.'],
        ],
      },
      {
        title: 'Untuk apa dan dasarnya',
        text: 'Data formulir dipakai untuk menjawab dan menindaklanjuti permintaan Anda. Data kunjungan dipakai untuk memperbaiki website. Kabar dari kami hanya dikirim jika Anda memilihnya. Dasarnya adalah persetujuan Anda. Kami tidak menjual data Anda.',
      },
      {
        title: 'Layanan yang membantu kami',
        text: 'Vercel (hosting), Supabase (penyimpanan), Resend dan Slack (notifikasi formulir), Google Analytics dan PostHog (data kunjungan). Tombol demo membuka Google Calendar dan pendaftaran partner membuka Tally; data yang Anda isi di sana diproses oleh layanan tersebut. Halaman Kontak menampilkan Google Maps dan sebagian halaman Portofolio menampilkan video YouTube; keduanya bisa memakai cookie Google sendiri. Sebagian layanan ini menyimpan data di luar Indonesia, termasuk Amerika Serikat.',
      },
      {
        title: 'Berapa lama disimpan',
        text: 'Data formulir paling lama 24 bulan sejak kontak terakhir. Data kunjungan paling lama 14 bulan. Setelah itu dihapus. Angka gabungan yang tidak menunjuk ke satu orang, seperti jumlah kunjungan per bulan, bisa disimpan lebih lama.',
      },
      {
        title: 'Hak Anda',
        text: 'Anda bisa meminta salinan, perbaikan, atau penghapusan data Anda, dan menarik persetujuan kapan saja. Kirim email ke connect@maleoai.com. Untuk cookie, buka "Pengaturan cookie" di bagian bawah website.',
      },
      {
        title: 'Perubahan',
        text: 'Jika kebijakan ini berubah, kami memberi tahu di halaman ini sebelum perubahan berlaku.',
      },
    ],
  },
  en: {
    title: 'Privacy Policy',
    description: 'What data Maleo AI collects, why, how long we keep it, and your rights.',
    effective: 'Effective from 28 December 2026',
    sections: [
      {
        title: 'Who we are',
        text: 'This website is run by CV Indo Tekno Digi (Maleo AI), Jl. Kayu Manis, Canggu, Bali 80351, Indonesia. Questions about your data: connect@maleoai.com.',
      },
      {
        title: 'What we collect',
        items: [
          ['From our form:', 'name, business email, company, phone or WhatsApp number if you give it, the product or service you are interested in, what you would like to achieve, when you plan to start, how you want to be contacted, whether you want news from us, and the page you sent it from and the page before it. The WhatsApp country code is filled in from your approximate country, which we do not store.'],
          ['From your visit, only if you accept cookies:', 'pages opened, the language you choose, the page or campaign you came from, clicks, scrolling, the product and start time chosen in our form, device type, approximate location, and a recording of how the page was used. Form text is masked in recordings.'],
        ],
      },
      {
        title: 'Why, and on what basis',
        text: 'We use form data to answer and follow up on your request. We use visit data to improve the website. We send news only if you choose it. The basis is your consent. We do not sell your data.',
      },
      {
        title: 'Services that help us',
        text: 'Vercel (hosting), Supabase (storage), Resend and Slack (form notifications), Google Analytics and PostHog (visit data). The demo button opens Google Calendar and the partner application opens Tally; what you enter there is processed by those services. The Contact page shows Google Maps and some Portfolio pages show YouTube videos; both may use Google\'s own cookies. Some of these services store data outside Indonesia, including in the United States.',
      },
      {
        title: 'How long we keep it',
        text: 'Form data for at most 24 months after our last contact. Visit data for at most 14 months. Then it is deleted. Combined numbers that do not point to one person, such as visits per month, may be kept longer.',
      },
      {
        title: 'Your rights',
        text: 'You can ask for a copy, a correction or deletion of your data, and withdraw consent at any time. Email connect@maleoai.com. For cookies, open "Cookie settings" at the bottom of the website.',
      },
      {
        title: 'Changes',
        text: 'If this policy changes, we say so on this page before the change takes effect.',
      },
    ],
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const { title, description } = policy[locale] ?? policy.en;
  return {
    title: `${title} | Maleo AI`,
    description,
    alternates: { canonical: localizedUrl(locale, '/privacy/'), languages: languageAlternates('/privacy/') },
  };
}

export default async function PrivacyPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { title, effective, sections } = policy[locale] ?? policy.en;

  return (
    <article className="mx-auto max-w-3xl px-4 pb-16 pt-32 sm:px-6">
      <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="mt-2 text-sm text-slate-600">{effective}</p>
      {sections.map((section) => (
        <section key={section.title} className="mt-8">
          <h2 className="mb-2 text-xl font-semibold">{section.title}</h2>
          {section.text && <p>{section.text}</p>}
          {section.items && (
            <ul className="list-disc space-y-2 pl-5">
              {section.items.map(([label, text]) => (
                <li key={label}>
                  <strong>{label}</strong> {text}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </article>
  );
}
