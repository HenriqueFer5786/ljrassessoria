import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { ConversionSection } from '@/sections/shared/ConversionSection';

const description = 'Converse com a LJR sobre contratação, orientação ou revisão de planos de saúde.';
export const metadata = pageMetadata('Contato', description, '/contato');

export default function Page() {
  return <><PageHero title="Fale com a LJR Assessoria" description={description} href="#contato" cta="Escolher meu atendimento" /><ConversionSection /></>;
}
