import type { Metadata, Viewport } from 'next'
import './globals.css'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B0B0B',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://cleanxdetailing.fr'),
  title: 'CleanX Detailing — Detailing Automobile Premium à Honfleur, Normandie',
  description:
    'Service de detailing automobile haut de gamme à Honfleur et en Normandie. Nettoyage intérieur & extérieur, protection céramique, rénovation peinture. Service mobile à domicile. Devis gratuit.',
  keywords: [
    'detailing honfleur',
    'detailing automobile honfleur',
    'nettoyage automobile honfleur',
    'nettoyage voiture honfleur',
    'préparation esthétique automobile honfleur',
    'protection céramique honfleur',
    'lavage auto premium honfleur',
    'detailing normandie',
    'polissage voiture honfleur',
    'nettoyage intérieur voiture normandie',
    'detailing mobile normandie',
    'soin carrosserie honfleur',
  ],
  authors: [{ name: 'CleanX Detailing' }],
  creator: 'CleanX Detailing',
  publisher: 'CleanX Detailing',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://cleanxdetailing.fr',
    siteName: 'CleanX Detailing',
    title: 'CleanX Detailing — Detailing Automobile Premium à Honfleur',
    description:
      'Redonnez à votre véhicule l'éclat qu'il mérite. Service de detailing haut de gamme à domicile en Normandie.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'CleanX Detailing — Detailing Automobile Premium Honfleur',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CleanX Detailing — Detailing Automobile Premium à Honfleur',
    description:
      'Service de detailing automobile haut de gamme à Honfleur, Normandie. Service mobile à domicile.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://cleanxdetailing.fr',
  },
  other: {
    'geo.region': 'FR-14',
    'geo.placename': 'Honfleur',
    'geo.position': '49.4183;0.2333',
    'ICBM': '49.4183, 0.2333',
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': 'https://cleanxdetailing.fr/#business',
      name: 'CleanX Detailing',
      description:
        'Service de detailing automobile haut de gamme à Honfleur et en Normandie. Nettoyage intérieur et extérieur, protection céramique, rénovation peinture, service mobile à domicile.',
      url: 'https://cleanxdetailing.fr',
      telephone: '+33762906580',
      email: 'cleanxdetailing14@gmail.com',
      image: 'https://cleanxdetailing.fr/og-image.jpg',
      logo: 'https://cleanxdetailing.fr/logo.png',
      priceRange: '€€€',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Honfleur',
        addressRegion: 'Normandie',
        postalCode: '14600',
        addressCountry: 'FR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 49.4183,
        longitude: 0.2333,
      },
      areaServed: [
        { '@type': 'City', name: 'Honfleur' },
        { '@type': 'City', name: 'Deauville' },
        { '@type': 'City', name: 'Trouville-sur-Mer' },
        { '@type': 'City', name: 'Lisieux' },
        { '@type': 'City', name: 'Caen' },
        { '@type': 'AdministrativeArea', name: 'Normandie' },
      ],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '08:00',
          closes: '19:00',
        },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services de Detailing Automobile',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Nettoyage Intérieur' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Nettoyage Extérieur' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Formule Complète' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Protection Céramique' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Rénovation Esthétique' } },
        ],
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '5',
        bestRating: '5',
        worstRating: '1',
        ratingCount: '47',
      },
      sameAs: [
        'https://www.instagram.com/cleanxdetailing14',
        'https://www.facebook.com/cleanxdetailing14',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://cleanxdetailing.fr/#website',
      url: 'https://cleanxdetailing.fr',
      name: 'CleanX Detailing',
      inLanguage: 'fr-FR',
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="antialiased bg-charcoal-50 text-charcoal-900 font-sans">
        {children}
      </body>
    </html>
  )
}
