import type { Metadata } from 'next';
import React from 'react';
import { ContactPage } from '../../components/ContactPage';

export const metadata: Metadata = {
  title: "Let's Talk — Free Software Consultation",
  description:
    'Schedule a free product engineering or UI/UX consultation with Digilab by Haltev in Jakarta Selatan. Share your project goals and timeline.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: "Let's Talk — Free Software Consultation | Digilab by Haltev",
    description:
      'Schedule a free product engineering or UI/UX consultation with Digilab by Haltev in Jakarta Selatan.',
    url: '/contact',
  },
};

export default async function ContactRoutePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Digilab by Haltev',
    description: 'Consultation inquiry form and Jakarta Selatan office contact details.',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <ContactPage preselectedService={params?.service} />
    </>
  );
}
