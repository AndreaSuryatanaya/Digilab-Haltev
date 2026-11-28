import Link from 'next/link';
import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { IMPACT_STATS, SITE_CONFIG, TEAM_MEMBERS } from '../data/siteConfig';

const PRINCIPLES = [
  {
    number: '01.',
    title: 'Long-Term Engineering Integrity',
    description:
      'We write clean, tested, and observable codebases designed so your internal team can maintain and extend them effortlessly years after launch.',
  },
  {
    number: '02.',
    title: 'Outcome-First Product Design',
    description:
      'Every UI flow is grounded in user validation and measurable business metrics—never decorative complexity.',
  },
  {
    number: '03.',
    title: 'Transparent Weekly Cadence',
    description:
      'Clients inspect real working software every sprint with clear architecture notes, open risk logs, and predictable milestones.',
  },
];

export function AboutPage() {
  return (
    <div className="bg-white">
      <section className="pt-12 pb-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-sm font-semibold text-[#0066FF] mb-3">About Digilab by Haltev</p>
            <h1
              className="font-display font-extrabold text-3xl sm:text-5xl text-[#0F172A] tracking-tight leading-tight mb-5"
              style={{ textWrap: 'balance' }}
            >
              Crafting dependable software for organizations that refuse to settle.
            </h1>
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
              Digilab by Haltev is a Jakarta-based software engineering studio uniting senior
              full-stack engineers, mobile specialists, product designers, and technical mentors. We
              build products that survive real-world traffic and earn genuine user trust.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg aspect-[16/9] max-h-[500px] w-full bg-slate-100">
            <img
              src="/images/about_studio_workspace_1795856884483.jpg"
              alt="Digilab by Haltev software studio workspace in Jakarta"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-10 border-t border-slate-100">
            {IMPACT_STATS.slice(0, 4).map((stat) => (
              <div key={stat.id}>
                <p className="font-display font-extrabold text-3xl sm:text-4xl text-[#0066FF] tabular-nums">
                  {stat.value}
                </p>
                <p className="font-display font-bold text-sm text-[#0F172A] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#FAFBFD] border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A] tracking-tight mb-10">
            How we think &amp; build
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PRINCIPLES.map((item) => (
              <div key={item.number} className="rounded-2xl bg-white border border-slate-200 p-7">
                <p className="font-mono text-sm font-semibold text-[#0066FF] tabular-nums mb-3">
                  {item.number}
                </p>
                <h3 className="font-display font-bold text-xl text-[#0F172A] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A] tracking-tight mb-8">
            Studio Leadership
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-14">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex items-start gap-4"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] text-[#0066FF] font-display font-bold text-lg flex items-center justify-center shrink-0">
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#0F172A]">{member.name}</h3>
                  <p className="text-xs font-semibold text-[#0066FF] mb-2">
                    {member.role} · {member.discipline}
                  </p>
                  <p className="text-xs text-[#475569] leading-relaxed">{member.experience}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#EFF6FF] border border-[#0066FF]/15 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-white text-[#0066FF] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-[#0F172A]">
                  {SITE_CONFIG.contact.hqTitle}
                </h3>
                <p className="text-sm text-[#334155]">
                  {SITE_CONFIG.contact.addressLine1} {SITE_CONFIG.contact.addressLine2}{' '}
                  {SITE_CONFIG.contact.addressLine3}
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold text-sm whitespace-nowrap shrink-0"
            >
              <span>Schedule a Studio Visit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
