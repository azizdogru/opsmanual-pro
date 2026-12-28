import { MetadataRoute } from 'next';
import { INDUSTRIES } from '@/data/industries';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://opsmanual-pro.vercel.app';

  const industryUrls = INDUSTRIES.map((kit) => ({
    url: `${baseUrl}/${kit.slug}`,
    lastModified: new Date('2026-12-28T00:00:00.000Z'),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/about`,
      lastModified: new Date('2026-12-28T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date('2026-12-28T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: new Date('2026-12-28T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date('2026-12-28T00:00:00.000Z'),
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    ...industryUrls,
    ...staticRoutes,
  ];
}
