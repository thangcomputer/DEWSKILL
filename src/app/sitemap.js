import { listPosters } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://giasutinhoc24h.com').replace(/\/+$/, '');
  const posters = await listPosters({ onlyPublished: true });

  const staticRoutes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/bai-viet`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/dieu-khoan`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/bao-mat`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  const articleRoutes = posters
    .filter((p) => p.slug || p.id)
    .map((p) => ({
      url: `${baseUrl}/bai-viet/${p.slug || p.id}`,
      lastModified: new Date(p.updatedAt || p.createdAt || Date.now()),
      changeFrequency: 'weekly',
      priority: p.pinned ? 0.85 : 0.8,
    }));

  return [...staticRoutes, ...articleRoutes];
}
