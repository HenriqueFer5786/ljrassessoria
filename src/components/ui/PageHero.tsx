import { Container } from './Container';
import { ButtonLink } from './ButtonLink';

export function PageHero({ title, description, eyebrow, cta = 'Fale com um especialista', href = '/contato' }: { title: string; description: string; eyebrow?: string; cta?: string; href?: string }) {
  return <section className="hero" aria-labelledby="page-title">
    <Container className="hero-content">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 id="page-title">{title}</h1>
      <p className="lead">{description}</p>
      <ButtonLink href={href}>{cta}</ButtonLink>
    </Container>
  </section>;
}
