import { services } from '@/content/services';
import { pageMetadata } from '@/lib/seo';
import { ServicePage } from '@/components/templates/ServicePage';

const service = services[1];

export const metadata = pageMetadata(service.title, service.description, '/' + service.slug);

export default function Page() {
  return <ServicePage service={service} />;
}
