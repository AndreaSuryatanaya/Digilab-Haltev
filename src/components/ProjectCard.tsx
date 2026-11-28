'use client';

import React, { useState } from 'react';
import { Globe, Smartphone, TabletSmartphone } from 'lucide-react';
import { PlatformType, PortfolioProject } from '../data/siteConfig';

interface ProjectCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
}

function PlatformIcon({ platform }: { platform: PlatformType }) {
  if (platform === 'android') {
    return (
      <span title="Android" className="inline-flex items-center text-emerald-600">
        <Smartphone className="w-4 h-4" />
      </span>
    );
  }
  if (platform === 'ios') {
    return (
      <span title="iOS" className="inline-flex items-center text-slate-700">
        <TabletSmartphone className="w-4 h-4" />
      </span>
    );
  }
  return (
    <span title="Web Platform" className="inline-flex items-center text-[#0066FF]">
      <Globe className="w-4 h-4" />
    </span>
  );
}

function CustomUiVisual({ variant, title }: { variant?: 'edutech' | 'analytics'; title: string }) {
  if (variant === 'edutech') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0052CC] via-[#0066FF] to-[#00C2FF] p-5 flex flex-col justify-between text-white">
        <div className="flex items-center justify-between text-xs opacity-90">
          <span className="font-mono">EduHub LMS</span>
          <span>Cohort 2025</span>
        </div>
        <div className="bg-white/95 text-[#0F172A] rounded-xl p-3.5 shadow-lg space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-display font-bold text-xs">{title}</span>
            <span className="text-[11px] font-semibold text-[#0066FF] tabular-nums">88% Done</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full w-[88%] rounded-full bg-[#0066FF]" />
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1 text-[10px] text-slate-600">
            <div className="rounded-lg bg-[#EFF6FF] p-2">
              <p className="font-bold text-[#0066FF] tabular-nums">12</p>
              <p>Modules</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-2">
              <p className="font-bold text-[#0F172A] tabular-nums">2.3x</p>
              <p>Review</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-2">
              <p className="font-bold text-emerald-600 tabular-nums">45K+</p>
              <p>Learners</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0A1628] via-[#0F294A] to-[#0066FF] p-5 flex flex-col justify-between text-white">
      <div className="flex items-center justify-between text-xs text-slate-300">
        <span className="font-mono">ArthaBank Ops</span>
        <span className="text-[#00C2FF] tabular-nums">SLA 99.98%</span>
      </div>
      <div className="bg-slate-900/85 border border-white/15 rounded-xl p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-display font-semibold text-xs text-white">{title}</span>
          <span className="text-[11px] text-[#00C2FF] tabular-nums">12m Batch</span>
        </div>
        <div className="flex items-end gap-1.5 h-14">
          {[42, 65, 54, 80, 68, 92, 85, 98].map((val, idx) => (
            <div
              key={idx}
              className="flex-1 rounded-t bg-gradient-to-t from-[#0066FF] to-[#00C2FF]"
              style={{ height: `${val}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group text-left bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-[#0066FF]/30 transition-all duration-200 overflow-hidden flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
    >
      <div className="p-3 pb-0">
        <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100 relative">
          {project.image && !imgError ? (
            <img
              src={project.image}
              alt={`${project.title} — ${project.clientName} software case study`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            />
          ) : (
            <CustomUiVisual variant={project.visualVariant} title={project.title} />
          )}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-2.5">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#EFF6FF] text-[#0066FF] font-display font-bold text-[10px]">
              {project.clientName.slice(0, 2).toUpperCase()}
            </span>
            <span className="text-xs font-bold tracking-tight text-[#475569]">
              {project.clientName}
            </span>
          </div>

          <h3 className="font-display font-bold text-lg text-[#0F172A] group-hover:text-[#0066FF] transition-colors leading-snug">
            {project.title}
          </h3>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1 text-xs text-[#64748B]">
          <span className="truncate">{project.tags.join(' · ')}</span>
          <div className="flex items-center gap-2 shrink-0">
            {project.platforms.map((platform) => (
              <PlatformIcon key={platform} platform={platform} />
            ))}
          </div>
        </div>
      </div>
    </button>
  );
}
