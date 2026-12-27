import ProductPage from '@/app/components/marketing/ProductPage';
import { pageMetadata } from '@/lib/site';

export async function generateMetadata({ params }) {
  return pageMetadata((await params).locale, '/products/private-ai-platform/', 'private_ai');
}

export default async function Page({ params }) {
  return <ProductPage id="private_ai" locale={(await params).locale} />;
}
