import type { Metadata } from 'next';
import React from 'react';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { SERVICES, SITE_CONFIG } from '../data/siteConfig';
import './globals.css';

const baseUrl = process.env.APP_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Digilab by Haltev — Software Engineering & Product Studio',
    template: '%s | Digilab by Haltev',
  },
  description:
    'Digilab by Haltev designs, builds, and scales mobile apps, web platforms, dashboards, and AI solutions for enterprises in Indonesia.',
  keywords: [
    'Digilab by Haltev',
    'software house Indonesia',
    'software engineering Jakarta',
    'mobile app development Indonesia',
    'web platform development',
    'UI/UX product design',
    'application modernization',
    'enterprise AI solutions',
  ],
  authors: [{ name: 'Digilab by Haltev' }],
  creator: 'Digilab by Haltev',
  publisher: 'Digilab by Haltev',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Digilab by Haltev',
    title: 'Digilab by Haltev — Software Engineering & Product Studio',
    description:
      'Digilab by Haltev designs, builds, and scales mobile apps, web platforms, dashboards, and AI solutions for enterprises in Indonesia.',
    images: [
      {
        url: '/images/hero_engineering_team_1795856883382.jpg',
        width: 1200,
        height: 900,
        alt: 'Digilab by Haltev software engineering team in Jakarta',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digilab by Haltev — Software Engineering & Product Studio',
    description:
      'Digilab by Haltev designs, builds, and scales mobile apps, web platforms, dashboards, and AI solutions for enterprises in Indonesia.',
    images: ['/images/hero_engineering_team_1795856883382.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_CONFIG.brandName,
    url: baseUrl,
    logo: `${baseUrl}${SITE_CONFIG.logoSrc}`,
    image: `${baseUrl}/images/hero_engineering_team_1795856883382.jpg`,
    description: SITE_CONFIG.heroDescription,
    telephone: SITE_CONFIG.contact.phoneDisplay,
    email: SITE_CONFIG.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${SITE_CONFIG.contact.addressLine1} ${SITE_CONFIG.contact.addressLine2}`,
      addressLocality: 'Jakarta Selatan',
      addressRegion: 'DKI Jakarta',
      postalCode: '12730',
      addressCountry: 'ID',
    },
    areaServed: 'ID',
    sameAs: [
      SITE_CONFIG.social.linkedin,
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.medium,
    ],
    makesOffer: SERVICES.map((svc) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: svc.title,
        description: svc.summary,
      },
    })),
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#14171A] antialiased selection:bg-[#0066FF]/15 selection:text-[#0066FF]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
