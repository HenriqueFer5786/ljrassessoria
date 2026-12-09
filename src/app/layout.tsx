import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Urbanist, Caveat, Inter } from 'next/font/google';
import '@/styles/globals.css';
import { JsonLd } from '@/components/seo/JsonLd';
import { organizationSchema } from '@/lib/seo';
import { site } from '@/config/site';
import { ContactModal } from '@/components/conversion/ContactModal';

const urbanist = Urbanist({
  subsets: ['latin'],
  variable: '--font-urbanist',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  weight: ['500', '600', '700'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: site.name,
  icons: {
    icon: { url: '/images/brand/monograma-color.png', type: 'image/png' },
    apple: { url: '/images/brand/monograma-color.png', type: 'image/png' },
  },
  description: 'Consultoria especializada em planos de saúde em Alfenas e região. Análise técnica, redução de custos e pós-venda contínuo sem custo para o cliente.',
  ...(site.origin ? { metadataBase: new URL(site.origin) } : {}),
  robots: { index: site.indexable, follow: site.indexable },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${urbanist.variable} ${caveat.variable} ${inter.variable} scroll-smooth`}>
      <body className="bg-[#ececea] text-[#111111] antialiased selection:bg-[#ff5a3d] selection:text-white">
        <a className="skip-link" href="#main-content">Ir para o conteúdo</a>
        <JsonLd data={organizationSchema()} />
        <main id="main-content" className="w-full min-w-0">{children}</main>
        <ContactModal />
      </body>
    </html>
  );
}
