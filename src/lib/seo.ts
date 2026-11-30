import type { Metadata } from 'next';
import { site } from '@/config/site';

export function absoluteUrl(path: string) {
  return site.origin ? new URL(path, site.origin).href : undefined;
}

export function pageMetadata(title: string, description: string, path: string, index = true): Metadata {
  const fullTitle = title + ' | ' + site.name;
  const url = absoluteUrl(path);
  const image = site.socialImage && absoluteUrl(site.socialImage);
  const indexable = site.indexable && index;
  return {
    title: { absolute: site.name },
    description,
    robots: { index: indexable, follow: indexable },
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      title: fullTitle, description, type: 'website', locale: 'pt_BR', siteName: site.name,
      ...(url ? { url } : {}),
      ...(image ? { images: [{ url: image, alt: site.name }] } : {}),
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title: fullTitle, description, ...(image ? { images: [image] } : {}) },
  };
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    ...(site.origin ? { '@id': site.origin + '/#organization', url: site.origin } : {}),
    name: site.name,
    description: site.description,
    areaServed: { '@type': 'City', name: 'Alfenas', containedInPlace: { '@type': 'State', name: 'Minas Gerais' } },
    ...(site.logo && site.origin ? { logo: absoluteUrl(site.logo) } : {}),
    ...(site.whatsapp ? { contactPoint: { '@type': 'ContactPoint', telephone: '+' + site.whatsapp, contactType: 'sales', availableLanguage: 'Portuguese' } } : {}),
    ...(site.instagram ? { sameAs: [site.instagram] } : {}),
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name, description,
    ...(site.origin ? { url: absoluteUrl(path), provider: { '@id': site.origin + '/#organization' } } : { provider: { '@type': 'Organization', name: site.name } }),
    areaServed: { '@type': 'City', name: 'Alfenas' },
  };
}

export function breadcrumbSchema(name: string, path: string) {
  if (!site.origin) return undefined;
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Início', item: absoluteUrl('/') },
    { '@type': 'ListItem', position: 2, name, item: absoluteUrl(path) },
  ] };
}
