import { site } from '@/config/site';

export function whatsappUrl(message: string) {
  return site.whatsapp ? 'https://wa.me/' + site.whatsapp + '?text=' + encodeURIComponent(message) : undefined;
}
