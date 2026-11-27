import { Section } from '@/components/ui/Section';
import { questions } from '@/content/home';

export function FaqSection() {
  return <Section id="perguntas" title="Perguntas frequentes" tone="muted"><div className="faq">{questions.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></Section>;
}
