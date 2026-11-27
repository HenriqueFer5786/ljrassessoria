import type { ReactNode } from 'react';

export function InfoCard({ title, children }: { title: string; children: ReactNode }) {
  return <article className="info-card"><h3>{title}</h3>{children}</article>;
}
