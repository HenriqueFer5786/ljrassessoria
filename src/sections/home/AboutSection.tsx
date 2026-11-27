import { Section } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/ButtonLink';

export function AboutSection() {
  return <Section id="quem-somos" title="Uma nova marca. Mais de 10 anos de experiência." description="Luana e João Paulo unem experiência em saúde suplementar ao compromisso de oferecer atendimento próximo e personalizado." tone="muted"><ButtonLink href="/quem-somos">Conheça nossa história</ButtonLink></Section>;
}
