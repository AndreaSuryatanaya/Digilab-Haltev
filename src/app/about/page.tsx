import type { Metadata } from 'next';
import React from 'react';
import { AboutPage } from '../../components/AboutPage';

export const metadata: Metadata = {
  title: 'About Us — Engineering Studio in Jakarta',
  description:
    'Learn about Digilab by Haltev, our engineering leadership, operating principles, and product delivery approach in Jakarta, Indonesia.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Digilab by Haltev — Engineering Studio in Jakarta',
    description:
      'Learn about Digilab by Haltev, our engineering leadership, operating principles, and product delivery approach.',
    url: '/about',
    images: ['/images/about_studio_workspace_1795856884483.jpg'],
  },
};

export default function AboutRoutePage() {
  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Digilab by Haltev',
    description:
      'Jakarta-based software engineering studio uniting senior full-stack engineers, mobile specialists, and UI/UX designers.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <AboutPage />
    </>
  );
}
