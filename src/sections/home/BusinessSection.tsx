import { Section } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/ButtonLink';

export function BusinessSection() {
  return <Section id="empresas" eyebrow="Saúde corporativa" title="Cuidar de quem faz sua empresa crescer também é estratégia." description="Orientação para contratar ou avaliar o plano de saúde da sua empresa, considerando sua equipe e a realidade do negócio." tone="dark"><ButtonLink href="/planos-empresariais">Conheça as soluções empresariais</ButtonLink></Section>;
}
