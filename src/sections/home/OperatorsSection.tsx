import { Section } from '@/components/ui/Section';
import { operators } from '@/content/home';

export function OperatorsSection() {
  if (!operators.length) return null;
  return <Section id="operadoras" title="Conheça as possibilidades"><ul className="grid grid--three">{operators.map(operator => <li className="info-card" key={operator.name}>{operator.name}</li>)}</ul></Section>;
}
