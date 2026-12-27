import ProductPage from '@/app/components/marketing/ProductPage';
import { pageMetadata } from '@/lib/site';

export async function generateMetadata({ params }) {
  return pageMetadata((await params).locale, '/products/ai-employee-agent-orchestrator/', 'orchestrator');
}

export default async function Page({ params }) {
  return <ProductPage id="orchestrator" locale={(await params).locale} />;
}
