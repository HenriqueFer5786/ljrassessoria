import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';

export default function NotFound() {
  return <section className="section"><Container><h1>Página não encontrada</h1><p>Volte ao início para conhecer nossas soluções.</p><ButtonLink href="/">Voltar ao início</ButtonLink></Container></section>;
}
