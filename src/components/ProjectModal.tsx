'use client';

import Link from 'next/link';
import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { PortfolioProject, SERVICES } from '../data/siteConfig';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const linkedService = SERVICES.find((s) => s.slug === project.serviceSlug);
  const contactHref = linkedService
    ? `/contact?service=${encodeURIComponent(linkedService.title)}`
    : '/contact';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close case study details"
          onClick={onClose}
          className="sticky top-4 float-right mr-4 mt-4 z-10 w-10 h-10 rounded-xl bg-white/95 border border-slate-200 text-[#0F172A] hover:bg-slate-100 flex items-center justify-center shadow-sm cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {project.image && (
          <div className="aspect-[16/9] w-full bg-slate-100 overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B] mb-2">
              <span className="text-[#0066FF] font-semibold">{project.clientName}</span>
              <span aria-hidden="true">·</span>
              <span>{project.industry}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
            </div>
            <h2
              id="project-modal-title"
              className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A] tracking-tight"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-base text-[#475569] leading-relaxed">{project.overview}</p>
          </div>

          <div className="rounded-xl bg-[#EFF6FF] border border-[#0066FF]/15 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#0066FF] uppercase tracking-wider">
              Measured Impact
            </span>
            <span className="font-display font-bold text-base text-[#0F172A] tabular-nums">
              {project.impactMetric}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-display font-bold text-sm text-[#0F172A] mb-1.5">
                The Challenge
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">{project.challenge}</p>
            </div>
            <div>
              <h3 className="font-display font-bold text-sm text-[#0F172A] mb-1.5">
                Our Solution
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-sm text-[#0F172A] mb-3">Key Outcomes</h3>
            <ul className="space-y-2">
              {project.outcomes.map((item, index) => (
                <li key={index} className="flex items-start gap-2.5 text-sm text-[#334155]">
                  <CheckCircle2 className="w-4 h-4 text-[#0066FF] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#64748B]">
              <span className="font-semibold text-[#0F172A] mr-2">Tech Stack:</span>
              <span>{project.techStack.join(' · ')}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/portfolio/${project.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 hover:border-[#0066FF] text-sm font-semibold text-[#0F172A] hover:text-[#0066FF] transition-colors whitespace-nowrap"
              >
                <span>Full Case Study</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <Link
                href={contactHref}
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Build Something Similar</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
