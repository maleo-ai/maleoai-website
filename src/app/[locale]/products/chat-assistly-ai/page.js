import ProductPage from '@/app/components/marketing/ProductPage';
import { pageMetadata } from '@/lib/site';

export async function generateMetadata({ params }) {
  return pageMetadata((await params).locale, '/products/chat-assistly-ai/', 'chat_assistly');
}

export default async function Page({ params }) {
  return <ProductPage id="chat_assistly" locale={(await params).locale} />;
}
