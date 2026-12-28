import { MetadataRoute } from 'next';
import { INDUSTRIES } from '@/data/industries';
import { OPS_GUIDES } from '@/data/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://opsmanual-pro.vercel.app';

  const industryUrls = INDUSTRIES.map((kit) => ({
    url: `${baseUrl}/${kit.slug}`,
    lastModified: new Date('2026-12-28T00:00:00.000Z'),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const guideUrls: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/guides`,
      lastModified: new Date('2026-12-28T00:00:00.000Z'),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    ...OPS_GUIDES.map((g) => ({
      url: `${baseUrl}/guides/${g.slug}`,
      lastModified: new Date(`${g.updatedAt}T00:00:00.000Z`),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date('2026-12-28T00:00:00.000Z'),
      changeFrequency: 'daily',
      priority: 1.0,
    },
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
      url: `${baseUrl}/privacy`,
      lastModified: new Date('2026-12-28T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date('2026-12-28T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: new Date('2026-12-28T00:00:00.000Z'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  return [...staticRoutes, ...guideUrls, ...industryUrls];
}
