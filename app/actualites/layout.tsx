import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Actualités et fest-noz à Orchies | Breizh Pévèle' },
  description: 'Actualités et événements de l’association de danse bretonne Breizh Pévèle à Orchies (Nord).',
  alternates: { canonical: '/actualites' },
  openGraph: { type: 'website', locale: 'fr_FR', siteName: 'Breizh Pévèle', url: '/actualites', title: 'Actualités et fest-noz à Orchies | Breizh Pévèle', description: 'Actualités et événements de l’association de danse bretonne Breizh Pévèle à Orchies (Nord).', images: ['/og-image.jpg'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
