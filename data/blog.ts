import type { BlogPost } from '@/types';

// Sample posts only. Replace with approved school news.
export const posts: BlogPost[] = [1, 2, 3].map((n) => ({
  slug: `sample-post-${n}`,
  title: `Sample post ${n}`,
  excerpt: 'Sample summary. Replace with a short introduction to the article.',
  body: ['Sample article text. Replace with approved school news or updates.'],
}));
