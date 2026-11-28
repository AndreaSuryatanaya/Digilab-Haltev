'use client';

import Link from 'next/link';
import React, { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '../data/siteConfig';
import { filterProjects } from '../utils/portfolioFilters';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

const CATEGORIES: ('All' | PortfolioCategory)[] = [
  'All',
  'Mobile App',
  'Web Platform',
  'UI/UX Design',
  'Enterprise & AI',
];

export function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PortfolioCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filtered = useMemo(
    () => filterProjects(PORTFOLIO_PROJECTS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery],
  );

  return (
    <div className="bg-white">
      <section className="pt-12 pb-12 bg-gradient-to-b from-[#EFF6FF]/60 to-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h1
            className="font-display font-extrabold text-3xl sm:text-5xl text-[#0F172A] tracking-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            Selected Works &amp; Case Studies
          </h1>
          <p className="text-base sm:text-lg text-[#475569] max-w-2xl leading-relaxed mb-8">
            Explore how Digilab by Haltev partners with ambitious enterprises across Indonesia to
            design, engineer, and scale high-reliability software products.
          </p>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#0066FF] text-white shadow-xs'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="portfolio-search" className="sr-only">
                Search projects by title, industry, or technology
              </label>
              <input
                id="portfolio-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search project, tech, industry..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0066FF]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FAFBFD]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center">
              <p className="font-display font-bold text-lg text-[#0F172A] mb-2">
                No matching projects found
              </p>
              <p className="text-sm text-[#475569] mb-5">
                Try clearing your search keyword or switching to All categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#0066FF] text-white text-sm font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((project) => (
                <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
              ))}
            </div>
          )}

          <div className="mt-16 rounded-2xl bg-white border border-slate-200 p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display font-bold text-2xl text-[#0F172A] mb-2">
                Have a similar digital product in mind?
              </h2>
              <p className="text-sm text-[#475569]">
                Share your roadmap with our architects and receive a practical delivery estimate.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold text-sm whitespace-nowrap shrink-0"
            >
              <span>Let&apos;s Talk!</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
