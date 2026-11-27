import type { Service } from '@/content/services';
import { JsonLd } from '@/components/seo/JsonLd';
import { serviceSchema, breadcrumbSchema } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { ProcessSection } from '@/sections/shared/ProcessSection';
import { FaqSection } from '@/sections/shared/FaqSection';
import { ConversionSection } from '@/sections/shared/ConversionSection';

export function ServicePage({ service }: { service: Service }) {
  return <>
    <JsonLd data={serviceSchema(service.title, service.description, '/' + service.slug)} />
    <JsonLd data={breadcrumbSchema(service.label, '/' + service.slug)} />
    <PageHero eyebrow={service.label} title={service.title} description={service.headline + ' ' + service.description} href="#contato" />
    <Section id="orientacao" title="Como podemos ajudar" tone="muted"><ul className="grid grid--three">{service.points.map(point => <li className="info-card" key={point}>{point}</li>)}</ul></Section>
    <ProcessSection /><FaqSection /><ConversionSection initialProfile={service.profile} />
  </>;
}
