import type { ReactNode } from 'react';
import { Container } from './Container';

type Props = { id: string; title: string; eyebrow?: string; description?: string; tone?: 'light' | 'muted' | 'dark'; children?: ReactNode };

export function Section({ id, title, eyebrow, description, tone = 'light', children }: Props) {
  return <section id={id} aria-labelledby={id + '-title'} className={'section section--' + tone}>
    <Container>
      <header className="section-heading">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id + '-title'}>{title}</h2>
        {description && <p className="lead">{description}</p>}
      </header>
      {children}
    </Container>
  </section>;
}
