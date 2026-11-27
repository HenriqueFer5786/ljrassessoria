import Link from 'next/link';
import type { ReactNode } from 'react';

export function ButtonLink({ href, children, variant = 'primary' }: { href: string; children: ReactNode; variant?: 'primary' | 'secondary' }) {
  const className = 'button button--' + variant;
  return href.startsWith('/') || href.startsWith('#') ? <Link className={className} href={href}>{children}</Link> : <a className={className} href={href} rel="noopener noreferrer">{children}</a>;
}
