import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Photos et vidéos de danse bretonne | Breizh Pévèle Orchies' },
  description: 'Photos et vidéos de l’association Breizh Pévèle à Orchies : cours de danse bretonne, musiciens et moments partagés.',
  alternates: { canonical: '/galerie' },
  openGraph: { type: 'website', locale: 'fr_FR', siteName: 'Breizh Pévèle', url: '/galerie', title: 'Photos et vidéos de danse bretonne | Breizh Pévèle Orchies', description: 'Photos et vidéos de l’association Breizh Pévèle à Orchies : cours de danse bretonne, musiciens et moments partagés.', images: ['/og-image.jpg'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
