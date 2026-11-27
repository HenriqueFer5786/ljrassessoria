import { pageMetadata, serviceSchema, breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageHero } from '@/components/ui/PageHero';
import { ProcessSection } from '@/sections/shared/ProcessSection';
import { AftercareSection } from '@/sections/home/AftercareSection';
import { FaqSection } from '@/sections/shared/FaqSection';
import { ConversionSection } from '@/sections/shared/ConversionSection';

const title = 'Assessoria de planos de saúde';
const description = 'Orientação na escolha, contratação e acompanhamento de planos de saúde em Alfenas e região.';
export const metadata = pageMetadata(title, description, '/assessoria');

export default function Page() {
  return <><JsonLd data={serviceSchema(title, description, '/assessoria')} /><JsonLd data={breadcrumbSchema('Assessoria', '/assessoria')} /><PageHero title={title} description={description} href="#contato" /><ProcessSection /><AftercareSection /><FaqSection /><ConversionSection /></>;
}
