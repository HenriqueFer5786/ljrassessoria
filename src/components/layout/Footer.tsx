import Link from 'next/link';
import { navigation, site } from '@/config/site';
import { Container } from '@/components/ui/Container';
import { Brand } from './Brand';

export function Footer() {
  return <footer className="site-footer"><Container>
    <div className="footer-grid">
      <div><Brand /><p>{site.description}</p></div>
      <nav aria-label="Navegação do rodapé"><h2>Explore</h2><ul>{navigation.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul></nav>
      <div><h2>Atendimento</h2><p>{site.region}</p><Link href="/contato">Contato</Link>{site.instagram && <p><a href={site.instagram}>Instagram</a></p>}<p><Link href="/privacidade">Privacidade</Link></p></div>
    </div>
    <p className="footer-note">LJR Assessoria. Disponibilidade e condições dos planos dependem da modalidade, operadora e região.</p>
  </Container></footer>;
}
