import { pageMetadata, breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/seo/JsonLd';
import { PageHero } from '@/components/ui/PageHero';
import { Section } from '@/components/ui/Section';
import { ConversionSection } from '@/sections/shared/ConversionSection';

const description = 'Conheça Luana e João Paulo, profissionais com mais de 10 anos de experiência no setor de saúde suplementar.';
export const metadata = pageMetadata('Quem somos', description, '/quem-somos');

export default function Page() {
  return <><JsonLd data={breadcrumbSchema('Quem somos', '/quem-somos')} /><PageHero title="Uma nova marca. Mais de 10 anos de experiência." description={description} href="#contato" /><Section id="historia" title="Confiança, clareza e proximidade" tone="muted"><p>A LJR nasceu para orientar empresas, pessoas e famílias na contratação de planos de saúde e oferecer acompanhamento após a venda.</p></Section><ConversionSection /></>;
}
