import { createAdminClient, supabase } from './supabase';
import { marked } from 'marked';
import { articleLanguage } from './languages';

// Configure marked for safe rendering
marked.setOptions({ breaks: true, gfm: true });

function mapPost(row) {
  return {
    id: row.id,
    slug: row.slug,
    language: articleLanguage(`${row.title} ${row.excerpt} ${row.content}`),
    title: row.title,
    seoTitle: row.seo_title,
    metaDescription: row.meta_description,
    excerpt: row.excerpt,
    // Convert markdown → HTML so BlogContent.js works unchanged
    content: row.content ? marked(row.content) : '',
    rawContent: row.content,
    author: {
      name: row.author_name || 'Maleo AI Team',
      role: row.author_role || '',
      bio: row.author_bio || '',
      avatar: row.author_avatar || '/images/authors/default-avatar.png',
      social: {
        linkedin: row.author_linkedin || '',
        twitter: row.author_twitter || '',
      },
    },
    category: row.category,
    tags: row.tags || [],
    publishDate: row.publish_date,
    readTime: row.read_time,
    featuredImage: row.featured_image,
    featured: row.featured,
    status: row.status,
    updatedDate: row.updated_at,
  };
}

// Use admin client for server-side data fetching
function getDb() {
  try {
    return createAdminClient();
  } catch (e) {
    // Fallback to public client if admin credentials not available
    return supabase;
  }
}

export async function getAllPosts() {
  const db = getDb();
  const { data, error } = await db
    .from('posts')
    .select('*')
    .eq('status', 'published')
    .order('publish_date', { ascending: false });

  // Next.js then keeps serving the last good page and sitemap, instead of storing one without articles
  if (error) throw new Error(`Posts did not load: ${error.message}`);
  return (data || []).map(mapPost);
}

export async function getFeaturedPosts() {
  const db = getDb();
  const { data, error } = await db
    .from('posts')
    .select('*')
    .eq('status', 'published')
    .eq('featured', true)
    .order('publish_date', { ascending: false });

  if (error) { 
    console.error('getFeaturedPosts error:', error); 
    return []; 
  }
  return (data || []).map(mapPost);
}

export async function getPostBySlug(slug) {
  const db = getDb();
  const { data, error } = await db
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .single();

  if (error?.code === 'PGRST116') return null; // no such article
  if (error) throw new Error(`Post did not load: ${error.message}`);
  return mapPost(data);
}

export async function getAllCategories() {
  const db = getDb();
  const { data } = await db
    .from('posts')
    .select('category')
    .eq('status', 'published');

  if (!data) return [];
  return [...new Set(data.map((r) => r.category).filter(Boolean))];
}

export async function getPostsByCategory(category) {
  const db = getDb();
  const { data, error } = await db
    .from('posts')
    .select('*')
    .eq('status', 'published')
    .ilike('category', category)
    .order('publish_date', { ascending: false });

  if (error) { 
    console.error('getPostsByCategory error:', error); 
    return []; 
  }
  return (data || []).map(mapPost);
}

export function formatDate(dateStr, locale) {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}
