'use client';

import Link from 'next/link';
import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  SERVICES,
  ServiceSlug,
} from '../data/siteConfig';
import { getProjectsByService, getServiceBySlug } from '../utils/portfolioFilters';
import { ServiceIcon } from './Illustrations';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

interface ServiceDetailPageProps {
  slug: ServiceSlug;
}

export function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const service = getServiceBySlug(SERVICES, slug);
  const relatedProjects = getProjectsByService(PORTFOLIO_PROJECTS, service.slug);

  return (
    <div className="bg-white">
      <section className="pt-12 pb-16 bg-gradient-to-b from-[#EFF6FF]/70 to-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {SERVICES.map((item) => {
              const active = item.slug === service.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0066FF] text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-[#334155] hover:border-[#0066FF] hover:text-[#0066FF]'
                  }`}
                >
                  {item.shortTitle}
                </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shadow-xs">
                  <ServiceIcon slug={service.slug} className="w-10 h-10" />
                </div>
                <span className="text-sm font-semibold text-[#0066FF]">
                  Digilab by Haltev Capabilities
                </span>
              </div>

              <h1
                className="font-display font-extrabold text-3xl sm:text-5xl text-[#0F172A] tracking-tight leading-tight mb-5"
                style={{ textWrap: 'balance' }}
              >
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-[#475569] leading-relaxed mb-8 max-w-2xl">
                {service.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold text-sm shadow-sm transition-colors"
                >
                  <span>Start a {service.shortTitle} Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-sm font-medium text-[#334155]">
                  {service.metricsHighlight}
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="font-display font-bold text-base text-[#0F172A] mb-4">
                Key Deliverables
              </h2>
              <ul className="space-y-3 mb-6">
                {service.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex items-start gap-2.5 text-sm text-[#334155]">
                    <CheckCircle2 className="w-4 h-4 text-[#0066FF] mt-0.5 shrink-0" />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-slate-100 text-xs text-[#64748B]">
                <span className="font-semibold text-[#0F172A] block mb-1">Core Stack</span>
                <span>{service.techStack.join(' · ')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A] tracking-tight mb-8">
            How we deliver
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((phase) => (
              <div
                key={phase.step}
                className="rounded-2xl border border-slate-200/80 bg-[#FAFBFD] p-6"
              >
                <p className="font-mono text-sm font-semibold text-[#0066FF] tabular-nums mb-3">
                  {phase.step}.
                </p>
                <h3 className="font-display font-bold text-lg text-[#0F172A] mb-2">
                  {phase.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">{phase.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="py-16 bg-[#F8FAFC] border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A] tracking-tight">
                Related Case Studies
              </h2>
              <Link href="/portfolio" className="text-sm font-semibold text-[#0066FF] hover:underline">
                View all portfolio projects →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
