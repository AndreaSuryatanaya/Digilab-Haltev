'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { SERVICES, SITE_CONFIG } from '../data/siteConfig';
import { ServiceIcon } from './Illustrations';

export function Navbar() {
  const pathname = usePathname() || '/';
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setServiceMenuOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServiceMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServiceMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isHome = pathname === '/';
  const isService = pathname.startsWith('/services');
  const isPortfolio = pathname.startsWith('/portfolio');
  const isAbout = pathname.startsWith('/about');

  const navLinkClass = (active: boolean) =>
    `relative py-2 text-sm font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
      active ? 'text-[#0066FF]' : 'text-[#334155] hover:text-[#0066FF]'
    }`;

  const ActiveBar = () => (
    <span
      aria-hidden="true"
      className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-5 h-[3px] rounded-full bg-[#0066FF]"
    />
  );

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Logo & Wordmark */}
        <Link
          href="/"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066FF] rounded-lg"
        >
          <img
            src={SITE_CONFIG.logoSrc}
            alt="Digilab by Haltev logo"
            className="w-10 h-10 object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="font-display font-extrabold text-xl tracking-tight text-[#0F172A]">
            Digilab <span className="font-semibold text-[#0066FF]">by Haltev</span>
          </span>
        </Link>

        {/* Zone 2: Clean Single-line Navigation Links */}
        <nav className="hidden md:flex items-center gap-9" aria-label="Primary navigation">
          <Link href="/" className={navLinkClass(isHome)}>
            HOME
            {isHome && <ActiveBar />}
          </Link>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={serviceMenuOpen}
              aria-haspopup="true"
              onClick={() => setServiceMenuOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 ${navLinkClass(
                isService || serviceMenuOpen,
              )}`}
            >
              <span>SERVICE</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  serviceMenuOpen ? 'rotate-180' : ''
                }`}
              />
              {isService && <ActiveBar />}
            </button>

            {serviceMenuOpen && (
              <div
                role="menu"
                aria-label="Services menu"
                className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+18px)] w-[760px] max-w-[92vw] bg-white rounded-2xl border border-slate-200/80 border-t-2 border-t-[#0066FF] shadow-2xl p-8 grid grid-cols-12 gap-8 z-50"
              >
                <div className="col-span-5 pr-2">
                  <p className="font-display font-bold text-xl leading-snug text-[#0F172A] mb-3">
                    What would you like to build today?
                  </p>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    A highly-experienced product engineering team and a modern, battle-tested
                    approach will empower you to create reliable applications that customers love.
                  </p>
                </div>
                <div className="col-span-7 grid grid-cols-2 gap-4">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      role="menuitem"
                      onClick={() => setServiceMenuOpen(false)}
                      className={`group flex items-center gap-3.5 p-3 rounded-xl text-left transition-colors ${
                        pathname === `/services/${service.slug}`
                          ? 'bg-[#EFF6FF] text-[#0066FF]'
                          : 'hover:bg-slate-50 text-[#0F172A]'
                      }`}
                    >
                      <ServiceIcon slug={service.slug} className="w-10 h-10 shrink-0" />
                      <span className="font-display font-semibold text-sm leading-snug group-hover:text-[#0066FF] transition-colors">
                        {service.shortTitle}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link href="/portfolio" className={navLinkClass(isPortfolio)}>
            PORTFOLIO
            {isPortfolio && <ActiveBar />}
          </Link>

          <Link href="/about" className={navLinkClass(isAbout)}>
            ABOUT
            {isAbout && <ActiveBar />}
          </Link>
        </nav>

        {/* Zone 3: Single Primary Action Button in Haltev Blue */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] active:scale-[0.98] text-white text-sm font-semibold shadow-sm shadow-[#0066FF]/20 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
          >
            <span>Let&apos;s Talk!</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-[#0F172A] hover:bg-slate-50 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-5 py-5 space-y-4">
          <div className="flex flex-col space-y-2">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-lg font-semibold text-sm ${
                isHome ? 'bg-[#EFF6FF] text-[#0066FF]' : 'text-[#334155]'
              }`}
            >
              Home
            </Link>
            <div className="px-3 py-1.5">
              <p className="text-xs font-semibold text-[#64748B] mb-2">Services</p>
              <div className="space-y-1 pl-2 border-l border-slate-200">
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-2.5 py-2 rounded-lg text-sm font-medium ${
                      pathname === `/services/${service.slug}`
                        ? 'text-[#0066FF] bg-[#EFF6FF]'
                        : 'text-[#334155]'
                    }`}
                  >
                    {service.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/portfolio"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-lg font-semibold text-sm ${
                isPortfolio ? 'bg-[#EFF6FF] text-[#0066FF]' : 'text-[#334155]'
              }`}
            >
              Portfolio
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-lg font-semibold text-sm ${
                isAbout ? 'bg-[#EFF6FF] text-[#0066FF]' : 'text-[#334155]'
              }`}
            >
              About
            </Link>
          </div>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] text-white text-sm font-semibold"
          >
            <span>Let&apos;s Talk!</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
