import Link from 'next/link';
import { Section } from '@/components/ui/Section';
import { InfoCard } from '@/components/ui/InfoCard';
import { services } from '@/content/services';

export function SolutionsSection() {
  return <Section id="solucoes" title="Cada realidade merece uma escolha diferente."><div className="grid grid--three">{services.map(service => <InfoCard key={service.slug} title={service.label}><p>{service.description}</p><Link className="text-link" href={'/' + service.slug}>Conheça as soluções {service.label.toLowerCase()} →</Link></InfoCard>)}</div></Section>;
}
