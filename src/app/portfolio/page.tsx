import type { Metadata } from 'next';
import React from 'react';
import { PortfolioPage } from '../../components/PortfolioPage';
import { PORTFOLIO_PROJECTS } from '../../data/siteConfig';

export const metadata: Metadata = {
  title: 'Portfolio & Software Case Studies',
  description:
    'Explore mobile apps, fintech platforms, telehealth systems, and enterprise AI dashboards engineered by Digilab by Haltev for leading Indonesian businesses.',
  alternates: {
    canonical: '/portfolio',
  },
  openGraph: {
    title: 'Portfolio & Software Case Studies | Digilab by Haltev',
    description:
      'Explore mobile apps, fintech platforms, telehealth systems, and enterprise AI dashboards engineered by Digilab by Haltev.',
    url: '/portfolio',
  },
};

export default function PortfolioRoutePage() {
  const portfolioJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Digilab by Haltev Portfolio & Case Studies',
    description: 'Software engineering case studies across fintech, healthcare, logistics, and retail.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: PORTFOLIO_PROJECTS.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.title,
        url: `/portfolio/${project.slug}`,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioJsonLd) }}
      />
      <PortfolioPage />
    </>
  );
}
