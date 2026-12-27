import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Actualités et fest-noz à Orchies | Breizh Pévèle' },
  description: 'Actualités et événements de l’association de danse bretonne Breizh Pévèle à Orchies (Nord).',
  alternates: { canonical: '/actualites' },
  openGraph: { type: 'website', locale: 'fr_FR', siteName: 'Breizh Pévèle', url: '/actualites', title: 'Actualités et fest-noz à Orchies | Breizh Pévèle', description: 'Actualités et événements de l’association de danse bretonne Breizh Pévèle à Orchies (Nord).', images: ['/og-image.jpg'] },
};

const festNoz = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: '8e Fest-Noz Breizh Pévèle',
  startDate: '2027-03-20T20:00:00+01:00',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  eventStatus: 'https://schema.org/EventScheduled',
  location: {
    '@type': 'Place',
    name: 'Salle du restaurant scolaire',
    address: { '@type': 'PostalAddress', addressLocality: 'Orchies', postalCode: '59310', addressCountry: 'FR' },
  },
  organizer: { '@type': 'Organization', name: 'Breizh Pévèle', url: 'https://breizh-pevele.vercel.app' },
  offers: { '@type': 'Offer', price: '8', priceCurrency: 'EUR' },
  image: 'https://breizh-pevele.vercel.app/og-image.jpg',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(festNoz) }} />
      {children}
    </>
  );
}
