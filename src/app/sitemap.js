import { getAllPosts } from '@/lib/posts';
import { articleAlternates, languageAlternates, localizedUrl } from '@/lib/site';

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
  const pages = PATHS.flatMap((path) =>
    ['en', 'id'].map((locale) => ({ url: localizedUrl(locale, path), alternates: { languages: languageAlternates(path) } })),
  );
  const articles = posts.map((post) => {
    const { canonical, languages } = articleAlternates(post);
    return { url: canonical, lastModified: post.updatedDate || post.publishDate, ...(languages && { alternates: { languages } }) };
  });
  return [...pages, ...articles];
}
