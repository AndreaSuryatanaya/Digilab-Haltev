import type { Metadata } from 'next';
import React from 'react';
import { HomePage } from '../components/HomePage';

export const metadata: Metadata = {
  title: 'Digilab by Haltev — Software Engineering & Product Studio',
  description:
    'Partner with Digilab by Haltev for end-to-end mobile applications, web platforms, UI/UX design, legacy modernization, and enterprise AI systems.',
  alternates: {
    canonical: '/',
  },
};

export default function Page() {
  return <HomePage />;
}
