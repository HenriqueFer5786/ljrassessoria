import Link from 'next/link';
import { navigation } from '@/config/site';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Brand } from './Brand';

export function Header() {
  return <header className="site-header">
    <Container className="header-inner">
      <Brand />
      <nav aria-label="Navegação principal" className="main-nav"><ul>{navigation.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul></nav>
      <ButtonLink href="/contato">Fale com a LJR</ButtonLink>
    </Container>
  </header>;
}
