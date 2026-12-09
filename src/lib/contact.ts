export const contacts = [
  { name: 'João Paulo', initials: 'JP', phone: '5535991575643', display: '+55 35 99157-5643' },
  { name: 'Luana Rosa', initials: 'LR', phone: '553597550219', display: '+55 35 9755-0219' },
] as const;

export const defaultContactMessage = 'Olá, LJR Assessoria! Gostaria de receber orientação sobre planos de saúde.';

export function whatsappUrl(message: string, phone: string = contacts[0].phone) {
  return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
}
