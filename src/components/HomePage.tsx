'use client';

import Link from 'next/link';
import React, { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import {
  CLIENT_LOGOS,
  IMPACT_STATS,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  SERVICES,
  ServiceSlug,
  SITE_CONFIG,
  TESTIMONIALS,
} from '../data/siteConfig';
import { paginateTestimonials } from '../utils/portfolioFilters';
import {
  ClientsHandshakeIllustration,
  ClientWordmark,
  CtaHandIllustration,
  DownloadsIllustration,
  ProjectsBentoIllustration,
  RatingsIllustration,
  RetentionIllustration,
  ServiceIcon,
  TestimonialPeopleGrid,
} from './Illustrations';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

export function HomePage() {
  const [activeServiceSlug, setActiveServiceSlug] = useState<ServiceSlug>('product-design');
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const visibleTestimonials = paginateTestimonials(TESTIMONIALS, testimonialIndex, 2);

  const handleScrollToServices = () => {
    const el = document.getElementById('services-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-white pt-10 pb-20 lg:pt-14 lg:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative z-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-10 -top-6 w-44 h-24 rounded-full bg-gradient-to-r from-[#FFEAE0] to-[#E6F0FF] opacity-70 -rotate-35 -z-10"
              />
              <h1
                className="font-display font-extrabold text-[#0066FF] tracking-tight leading-[1.14] mb-6"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.35rem)', textWrap: 'balance' }}
              >
                {SITE_CONFIG.tagline}
              </h1>
              <p className="text-base sm:text-lg text-[#334155] leading-relaxed mb-9 max-w-xl">
                {SITE_CONFIG.heroDescription}
              </p>
              <button
                type="button"
                onClick={handleScrollToServices}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] active:scale-[0.98] text-white font-semibold text-sm shadow-md shadow-[#0066FF]/20 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
              >
                <span>Scroll to learn more</span>
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-6 relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 top-1/2 -translate-y-1/2 w-56 h-56 rounded-full border-[18px] border-[#EFF6FF] -z-10"
              />
              <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-100 bg-slate-100 aspect-[4/3]">
                <img
                  src="/images/hero_engineering_team_1795856883382.jpg"
                  alt="Digilab by Haltev engineering and product design team collaborating in Jakarta"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUSTED LOGOS & INTERACTIVE SERVICES SHOWCASE */}
      <section
        id="services-section"
        className="bg-[#F8FAFC] rounded-t-[2.5rem] pt-14 pb-20 border-t border-slate-100"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-16">
            <p className="font-display font-bold text-base sm:text-lg text-[#1E293B] mb-8">
              Top-Notch Industry and Technology Leaders Trust Our Services
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
              {CLIENT_LOGOS.filter((c) => c.featured).map((client) => (
                <ClientWordmark key={client.id} name={client.name} />
              ))}
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2
              className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] tracking-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              What would you like to build today?
            </h2>
            <p className="text-base text-[#475569] leading-relaxed">
              A highly-experienced product engineering team and a modern and battle-tested approach
              will empower you to create innovative applications that customers love.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {SERVICES.map((service) => {
              const isActive = service.slug === activeServiceSlug;
              return (
                <div
                  key={service.slug}
                  className={`rounded-2xl transition-all duration-200 flex flex-col justify-between ${
                    isActive
                      ? 'lg:col-span-6 bg-white border border-slate-200/80 shadow-lg p-7'
                      : 'lg:col-span-2 bg-[#EFF6FF] hover:bg-[#E2EEFF] border border-[#DCEAFF] p-6 cursor-pointer'
                  }`}
                  onClick={() => {
                    if (!isActive) {
                      setActiveServiceSlug(service.slug);
                    }
                  }}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-6">
                      <div
                        className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                          isActive ? 'bg-[#EFF6FF]' : 'bg-white/80'
                        }`}
                      >
                        <ServiceIcon slug={service.slug} className="w-11 h-11" />
                      </div>
                      <div className="flex flex-col items-center gap-1 pt-1" aria-hidden="true">
                        <span className="w-0.5 h-8 rounded-full bg-gradient-to-b from-[#FF7A59] to-[#0066FF]/30" />
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${
                            isActive ? 'bg-[#0066FF]' : 'bg-[#FF7A59]'
                          }`}
                        />
                      </div>
                    </div>

                    <h3
                      className={`font-display font-bold tracking-tight text-[#0F172A] ${
                        isActive ? 'text-2xl mb-3' : 'text-lg leading-snug'
                      }`}
                    >
                      {service.title}
                    </h3>

                    {isActive && (
                      <p className="text-sm text-[#475569] leading-relaxed mb-6">
                        {service.summary}
                      </p>
                    )}
                  </div>

                  {isActive ? (
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#0066FF] hover:text-[#0052CC] transition-colors w-fit"
                    >
                      <span>Discover More</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveServiceSlug(service.slug);
                      }}
                      className="mt-6 text-left text-xs font-semibold text-[#0066FF] hover:underline cursor-pointer"
                    >
                      Preview service
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. IMPACT BENTO STATS GRID */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="pb-2">
                <h2
                  className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] tracking-tight leading-snug max-w-2xl"
                  style={{ textWrap: 'balance' }}
                >
                  We&apos;ve hit any complexity of cases and years of product engineering experience
                  to ensure a long-lasting impact.
                </h2>
              </div>

              <div className="rounded-2xl bg-[#F4F6F9] border border-slate-200/60 p-7 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="max-w-xs">
                  <p className="font-display font-extrabold text-5xl sm:text-6xl text-[#0066FF] tabular-nums tracking-tight">
                    {IMPACT_STATS[0].value}
                  </p>
                  <p className="font-display font-bold text-lg text-[#0F172A] mt-1 mb-3">
                    {IMPACT_STATS[0].label}
                  </p>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {IMPACT_STATS[0].description}
                  </p>
                </div>
                <ProjectsBentoIllustration />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-[#FFF6E9] p-6 sm:p-7 flex flex-col justify-between gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display font-extrabold text-4xl sm:text-5xl text-[#0066FF] tabular-nums">
                        {IMPACT_STATS[2].value}
                      </p>
                      <p className="font-display font-bold text-base text-[#0F172A] mt-1">
                        {IMPACT_STATS[2].label}
                      </p>
                    </div>
                    <DownloadsIllustration />
                  </div>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {IMPACT_STATS[2].description}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#E8F4FF] p-6 sm:p-7 flex flex-col justify-between gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display font-extrabold text-4xl sm:text-5xl text-[#0066FF] tabular-nums">
                        {IMPACT_STATS[3].value}
                      </p>
                    </div>
                    <RatingsIllustration />
                  </div>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    Average ratings on <strong className="text-[#0F172A]">App Store</strong> and{' '}
                    <strong className="text-[#0F172A]">Google Play Store</strong>.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="flex-1 rounded-2xl bg-gradient-to-b from-[#EEF4FF] to-[#D8E7FF] border border-[#0066FF]/10 pt-8 px-6 pb-0 flex flex-col justify-between items-center text-center overflow-hidden">
                <div>
                  <p
                    className="font-display font-bold text-lg text-[#0F172A] leading-snug max-w-[270px] mx-auto mb-5"
                    style={{ textWrap: 'balance' }}
                  >
                    {IMPACT_STATS[1].description}
                  </p>
                  <p className="font-display font-extrabold text-6xl text-[#0066FF] tabular-nums tracking-tight">
                    {IMPACT_STATS[1].value}
                  </p>
                  <p className="font-display font-semibold text-base text-[#0F172A] mt-1">
                    {IMPACT_STATS[1].label}
                  </p>
                </div>
                <div className="mt-6 w-full flex justify-center">
                  <ClientsHandshakeIllustration />
                </div>
              </div>

              <div className="rounded-2xl bg-[#FBE24D] p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display font-extrabold text-4xl sm:text-5xl text-[#0066FF] tabular-nums">
                      {IMPACT_STATS[4].value}
                    </p>
                    <p className="font-display font-bold text-base text-[#0F172A] mt-1">
                      {IMPACT_STATS[4].label}
                    </p>
                  </div>
                  <RetentionIllustration />
                </div>
                <p className="text-sm text-[#1E293B] leading-relaxed">
                  {IMPACT_STATS[4].description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PORTFOLIO SHOWCASE */}
      <section className="py-20 bg-[#FAFBFD] border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2
              className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] tracking-tight mb-3"
              style={{ textWrap: 'balance' }}
            >
              We build ONLY what customers love
            </h2>
            <p className="text-base text-[#475569]">
              Beautifully designed, passionately engineered, and incredibly reliable
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {PORTFOLIO_PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#0066FF] text-[#0066FF] hover:bg-[#0066FF] hover:text-white font-semibold text-sm transition-colors"
            >
              <span>Explore Full Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. HAPPY CLIENTS GRID */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] tracking-tight mb-4">
            Happy Clients
          </h2>
          <p className="text-base text-[#475569] max-w-2xl mx-auto mb-14 leading-relaxed">
            We pride ourselves on our commitment to quality and customer satisfaction. We strive to
            exceed our client&apos;s expectations at every step of the way, delivering reliable,
            sustainable, and loveable software solutions.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-10 items-center justify-items-center mb-12">
            {CLIENT_LOGOS.map((client) => (
              <div key={client.id} className="py-2">
                <ClientWordmark name={client.name} />
              </div>
            ))}
          </div>

          <p className="font-display font-bold text-base text-[#0F172A]">and many more...</p>
        </div>
      </section>

      {/* 6. TESTIMONIALS CAROUSEL */}
      <section className="py-20 bg-[#F8FAFC] border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 mb-12">
            <div className="max-w-xl">
              <h2
                className="font-display font-extrabold text-3xl sm:text-4xl text-[#0F172A] tracking-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                What people say about Digilab
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                Years of collaboration, they know how Digilab by Haltev works and how our
                engineering craft delights their users and strengthens their businesses.
              </p>
            </div>
            <TestimonialPeopleGrid />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {visibleTestimonials.map((item) => (
              <article
                key={item.id}
                className="relative overflow-hidden rounded-2xl bg-white border border-slate-200/70 shadow-sm p-7 sm:p-8 flex flex-col justify-between"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -left-12 w-56 h-36 bg-[#EFF6FF] -rotate-12 rounded-3xl"
                />

                <div className="relative z-10 flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-14 h-14 rounded-full border-2 border-[#0066FF]/20 flex items-center justify-center font-display font-bold text-base text-[#0066FF] shrink-0"
                      style={{ backgroundColor: item.accentBg }}
                    >
                      {item.initials}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-[#0F172A]">{item.name}</h3>
                      <p className="text-xs text-[#475569]">
                        {item.role} · {item.company}
                      </p>
                    </div>
                  </div>
                  <ClientWordmark name={item.company} />
                </div>

                <blockquote className="relative z-10 text-sm sm:text-base text-[#334155] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </article>
            ))}
          </div>

          <div className="mt-9 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonials"
              onClick={() =>
                setTestimonialIndex(
                  (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
                )
              }
              className="w-11 h-11 rounded-xl border border-slate-200 bg-white hover:border-[#0066FF] hover:text-[#0066FF] text-[#334155] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              onClick={() => setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
              className="w-11 h-11 rounded-xl border border-slate-200 bg-white hover:border-[#0066FF] hover:text-[#0066FF] text-[#334155] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. CTA SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <h2
                className="font-display font-extrabold text-4xl sm:text-5xl text-[#0F172A] tracking-tight mb-5"
                style={{ textWrap: 'balance' }}
              >
                Love what we do?
              </h2>
              <p className="text-base sm:text-lg text-[#475569] leading-relaxed mb-8 max-w-lg">
                Your ideas matter to us. Share what you have in mind, feel free to discuss it (for
                free!) and see what we can do!
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] active:scale-[0.98] text-white font-semibold text-sm shadow-md shadow-[#0066FF]/20 transition-all"
              >
                <span>Let&apos;s Talk!</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <CtaHandIllustration />
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
