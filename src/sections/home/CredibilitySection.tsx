import { Section } from '@/components/ui/Section';
import { credibility } from '@/content/home';

export function CredibilitySection() {
  return <Section id="credibilidade" title="Experiência que acompanha suas escolhas" tone="muted"><ul className="grid grid--four">{credibility.map(item => <li className="stat" key={item}>{item}</li>)}</ul></Section>;
}
