import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_PROJECTS, SERVICES } from '../../../data/siteConfig';

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return { title: 'Case Study Not Found' };
  }

  return {
    title: `${project.title} Case Study`,
    description: project.overview.slice(0, 158),
    alternates: {
      canonical: `/portfolio/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — ${project.clientName} | Digilab by Haltev`,
      description: project.subtitle,
      url: `/portfolio/${project.slug}`,
      images: project.image ? [{ url: project.image, alt: project.title }] : undefined,
    },
  };
}

export default async function CaseStudyRoutePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const linkedService = SERVICES.find((s) => s.slug === project.serviceSlug);
  const contactHref = linkedService
    ? `/contact?service=${encodeURIComponent(linkedService.title)}`
    : '/contact';

  const caseStudyJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    headline: project.subtitle,
    description: project.overview,
    datePublished: project.year,
    creator: {
      '@type': 'Organization',
      name: 'Digilab by Haltev',
    },
  };

  return (
    <article className="bg-white py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-10">
        <div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0066FF] hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B] mb-3">
            <span className="text-[#0066FF] font-semibold">{project.clientName}</span>
            <span aria-hidden="true">·</span>
            <span>{project.industry}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <h1
            className="font-display font-extrabold text-3xl sm:text-5xl text-[#0F172A] tracking-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed">{project.overview}</p>
        </div>

        {project.image && (
          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg aspect-[16/9] bg-slate-100">
            <img
              src={project.image}
              alt={`${project.title} showcase`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="rounded-2xl bg-[#EFF6FF] border border-[#0066FF]/15 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#0066FF] uppercase tracking-wider">
            Measured Impact
          </span>
          <span className="font-display font-bold text-xl text-[#0F172A] tabular-nums">
            {project.impactMetric}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-display font-bold text-lg text-[#0F172A] mb-2">The Challenge</h2>
            <p className="text-sm text-[#475569] leading-relaxed">{project.challenge}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6">
            <h2 className="font-display font-bold text-lg text-[#0F172A] mb-2">Our Solution</h2>
            <p className="text-sm text-[#475569] leading-relaxed">{project.solution}</p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#FAFBFD] border border-slate-200 p-7">
          <h2 className="font-display font-bold text-lg text-[#0F172A] mb-4">Key Outcomes</h2>
          <ul className="space-y-3">
            {project.outcomes.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#334155]">
                <CheckCircle2 className="w-4 h-4 text-[#0066FF] mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#64748B]">
              <span className="font-semibold text-[#0F172A] mr-2">Tech Stack:</span>
              <span>{project.techStack.join(' · ')}</span>
            </div>
            <Link
              href={contactHref}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold text-sm whitespace-nowrap"
            >
              <span>Build Something Similar</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
