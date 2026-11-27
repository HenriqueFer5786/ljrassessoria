import type { MetadataRoute } from 'next';
import { site, publicRoutes } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.indexable || !site.origin) return [];
  return publicRoutes.map(path => ({ url: new URL(path, site.origin).href }));
}
