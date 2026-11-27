import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/ui/Container';

export const metadata = pageMetadata('Privacidade', 'Informações preliminares de privacidade do site.', '/privacidade', false);

export default function Page() {
  return <article className="section"><Container><h1>Privacidade</h1><p>A política definitiva está em preparação e deverá ser validada pela LJR antes do lançamento público.</p><p>O formulário inicial permite selecionar o perfil e a intenção de contato. Não informe dados de saúde nesta etapa.</p></Container></article>;
}
