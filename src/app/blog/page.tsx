import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/Container';

export const metadata = pageMetadata('Conteúdos', 'Conteúdos sobre saúde suplementar e planos de saúde.', '/blog', false);

export default function Page() {
  return <section className="section"><Container><h1>Conteúdos sobre saúde suplementar</h1><p>Em breve, materiais para apoiar suas escolhas.</p></Container></section>;
}
