import { Section } from '@/components/ui/Section';
import { LeadForm } from '@/components/conversion/LeadForm';

export function ConversionSection({ initialProfile = 'empresa' }: { initialProfile?: 'empresa' | 'familia' | 'individual' }) {
  return <Section id="contato" title="Vamos conversar sobre o que você precisa?" description="Escolha seu perfil e o motivo do contato." tone="dark"><LeadForm initialProfile={initialProfile} /></Section>;
}
