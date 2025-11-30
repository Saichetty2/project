import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Gold Buyers Near Me | Instant Cash for Gold in Mancherial, NTPC, Godavarikhani | Trimukha Financial Services',
  description: 'Trusted gold buyers in Mancherial, NTPC, Mandamarri, Bellampalli, Kaghaznagar, Peddapalli, and Godavarikhani. Get instant cash for your gold jewelry, coins, and ornaments. Best market prices, safe transactions, and immediate payment. Contact: +91 9989872527',
  keywords: [
    'gold buyers near me',
    'gold buyers in mancherial',
    'gold buyers in ntpc',
    'gold buyers in mandamarri',
    'gold buyers in bellampalli',
    'gold buyers in kaghaznagar',
    'gold buyers in peddapalli',
    'gold buyers in godavarikhani',
    'sell gold for cash',
    'instant cash for gold',
    'gold buying service telangana',
    'trimukha financial services',
  ],
  authors: [{ name: 'Trimukha Financial Services Private Limited' }],
  creator: 'Trimukha Financial Services',
  publisher: 'Trimukha Financial Services',
  metadataBase: new URL('https://trimukhafinancial.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    title: 'Gold Buyers Near Me | Instant Cash for Gold in Godavarikhani, Mancherial, NTPC',
    description: 'Sell your gold and get instant cash in Mancherial, NTPC, Mandamarri, Bellampalli, Kaghaznagar, Peddapalli, Godavarikhani. Best rates, safe transactions. Contact: +91 9989872527',
    siteName: 'Trimukha Financial Services',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Trimukha Financial Services - Gold Buyers Near Me',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gold Buyers Near Me | Instant Cash for Gold in Telangana',
    description: 'Trusted gold buyers in Mancherial, NTPC, Godavarikhani. Get instant cash for your gold. Best prices, safe transactions. Call +91 9989872527',
    images: ['/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: 'Trimukha Financial Services Private Limited',
    image: 'https://trimukhafinancial.com/logo.jpg',
    '@id': 'https://trimukhafinancial.com',
    url: 'https://trimukhafinancial.com',
    telephone: '+919989872527',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Godavarikhani',
      addressLocality: 'Godavarikhani',
      addressRegion: 'Telangana',
      postalCode: '505209',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 18.75,
      longitude: 79.45,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ],
      opens: '09:00',
      closes: '18:00',
    },
    sameAs: [
      'https://wa.me/919989872527',
    ],
    areaServed: [
      {
        '@type': 'City',
        name: 'Mancherial',
      },
      {
        '@type': 'City',
        name: 'NTPC',
      },
      {
        '@type': 'City',
        name: 'Mandamarri',
      },
      {
        '@type': 'City',
        name: 'Bellampalli',
      },
      {
        '@type': 'City',
        name: 'Kaghaznagar',
      },
      {
        '@type': 'City',
        name: 'Peddapalli',
      },
      {
        '@type': 'City',
        name: 'Godavarikhani',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Gold Buying Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Gold Jewelry Buying',
            description: 'We buy all types of gold jewelry with instant cash payment',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Gold Coins Buying',
            description: 'Buy gold coins at best market rates',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Gold Ornaments Buying',
            description: 'Purchase gold ornaments with transparent evaluation',
          },
        },
      ],
    },
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
