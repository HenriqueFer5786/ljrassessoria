import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/manrope';
import '@fontsource-variable/inter';
import '@/styles/globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { JsonLd } from '@/components/seo/JsonLd';
import { organizationSchema } from '@/lib/seo';
import { site } from '@/config/site';

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
  ...(site.origin ? { metadataBase: new URL(site.origin) } : {}),
  robots: { index: site.indexable, follow: site.indexable },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><body>
    <a className="skip-link" href="#main-content">Ir para o conteúdo</a>
    <JsonLd data={organizationSchema()} />
    <Header /><main id="main-content">{children}</main><Footer />
  </body></html>;
}
