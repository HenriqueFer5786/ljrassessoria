import { pageMetadata } from '@/lib/seo';
import { site } from '@/config/site';
import { AuraHeader } from '@/components/aura/AuraHeader';
import { AuraHero } from '@/components/aura/AuraHero';
import { AuraHeroCollage } from '@/components/aura/AuraHeroCollage';
import { AuraTrustStrip } from '@/components/aura/AuraTrustStrip';
import { AuraMarquees } from '@/components/aura/AuraMarquees';
import { AuraEditorial } from '@/components/aura/AuraEditorial';
import { AuraProofStats } from '@/components/aura/AuraProofStats';
import { AuraStackingCards } from '@/components/aura/AuraStackingCards';
import { AuraWorkflow } from '@/components/aura/AuraWorkflow';
import { AuraInsideStamp } from '@/components/aura/AuraInsideStamp';
import { AuraComparison } from '@/components/aura/AuraComparison';
import { AuraAudienceProfiles } from '@/components/aura/AuraAudienceProfiles';
import { AuraFaq } from '@/components/aura/AuraFaq';
import { AuraLeadForm } from '@/components/aura/AuraLeadForm';
import { AuraFooter } from '@/components/aura/AuraFooter';
import { AuraWhatsAppButton } from '@/components/aura/AuraWhatsAppButton';

export const metadata = pageMetadata(
  'Planos de Saúde em Alfenas e Região | LJR Assessoria',
  'Consultoria especializada em saúde suplementar. Planos empresariais, individuais e familiares sem custo de consultoria e com pós-venda contínuo.',
  '/'
);

export default function HomePage() {
  return (
    <div id="top" className="min-h-screen bg-[#ececea] text-[#111111] font-sans antialiased relative">
      {/* Liquid Glass Floating Header */}
      <AuraHeader />

      {/* Main Page Content */}
      <AuraHero />
      <AuraHeroCollage />
      <AuraTrustStrip />
      <AuraMarquees />
      <AuraEditorial />
      <AuraProofStats />
      <AuraStackingCards />
      <AuraWorkflow />
      <AuraInsideStamp />
      <AuraComparison />
      <AuraAudienceProfiles />
      <AuraFaq />
      <AuraLeadForm />
      <AuraFooter />

      {/* Official Floating WhatsApp Button */}
      <AuraWhatsAppButton />
    </div>
  );
}
