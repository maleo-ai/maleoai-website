import { getAllPosts } from '@/lib/posts';
import { languageAlternates, localizedUrl } from '@/lib/site';

export const revalidate = 3600;

const PATHS = [
  '/',
  '/products/chat-assistly-ai/',
  '/products/ai-employee-agent-orchestrator/',
  '/products/private-ai-platform/',
  '/services/ai-solutions/',
  '/services/geo/',
  '/services/web-app-development/',
  '/services/remote-tech-talent/',
  '/portfolio/',
  '/portfolio/ai-assistant-legal-documents/',
  '/portfolio/ai-business-assistant/',
  '/portfolio/ai-digital-supervisor/',
  '/portfolio/customer-service-chatbot/',
  '/portfolio/maleo-ai-deepfake-detector/',
  '/about/',
  '/insights/',
  '/contact/',
  '/privacy/',
];

export default async function sitemap() {
  const posts = await getAllPosts();
  const pages = [
    ...PATHS.map((path) => ({ path })),
    ...posts.map((post) => ({ path: `/insights/${post.slug}/`, lastModified: post.updatedDate || post.publishDate })),
  ];
  return pages.flatMap(({ path, lastModified }) =>
    ['en', 'id'].map((locale) => ({
      url: localizedUrl(locale, path),
      lastModified,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
