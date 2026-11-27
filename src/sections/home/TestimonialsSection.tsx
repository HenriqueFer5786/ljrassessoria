import { Section } from '@/components/ui/Section';
import { testimonials } from '@/content/home';

export function TestimonialsSection() {
  if (!testimonials.length) return null;
  return <Section id="depoimentos" title="Confiança construída através de relações." tone="muted"><div className="grid grid--three">{testimonials.map(item => <figure className="info-card" key={item.author + item.quote}><blockquote>{item.quote}</blockquote><figcaption>{item.author}</figcaption></figure>)}</div></Section>;
}
