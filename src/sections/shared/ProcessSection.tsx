import { Section } from '@/components/ui/Section';
import { steps } from '@/content/home';

export function ProcessSection() {
  return <Section id="processo" title="Da primeira conversa ao acompanhamento."><ol className="grid grid--four steps">{steps.map((step, index) => <li className="info-card" key={step.title}><span className="step-number">{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol></Section>;
}
