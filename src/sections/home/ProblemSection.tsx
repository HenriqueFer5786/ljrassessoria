import { Section } from '@/components/ui/Section';
import { InfoCard } from '@/components/ui/InfoCard';

export function ProblemSection() {
  return <Section id="escolha" title="Um plano de saúde não deveria ser escolhido apenas pelo preço." tone="muted"><div className="grid grid--two">
    <InfoCard title="O que considerar"><ul><li>Rede credenciada e região</li><li>Carências e coberturas</li><li>Condições de contratação</li></ul></InfoCard>
    <InfoCard title="Como a LJR orienta"><ul><li>Atendimento personalizado</li><li>Clareza sobre as condições</li><li>Acompanhamento pós-venda</li></ul></InfoCard>
  </div></Section>;
}
