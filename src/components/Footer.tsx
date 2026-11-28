import Link from 'next/link';
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SERVICES, SITE_CONFIG } from '../data/siteConfig';
import { FooterContourPattern } from './Illustrations';

export function Footer() {
  const whatsappHref = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappPrefill,
  )}`;

  return (
    <>
      <footer className="relative bg-[#111315] text-white overflow-hidden">
        <FooterContourPattern />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12">
          {/* Top Statement + HQ Jakarta Contact */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-5">
                <img
                  src={SITE_CONFIG.logoSrc}
                  alt="Digilab by Haltev"
                  className="w-8 h-8 object-contain"
                  referrerPolicy="no-referrer"
                />
                <span className="font-display font-bold text-lg tracking-tight text-white">
                  {SITE_CONFIG.brandName}
                </span>
              </div>
              <p className="font-display font-bold text-xl sm:text-2xl leading-relaxed text-white max-w-2xl">
                {SITE_CONFIG.footerStatement}
              </p>
            </div>

            <div className="lg:col-span-5 lg:pl-12">
              <h3 className="font-display font-bold text-base text-white mb-3">
                {SITE_CONFIG.contact.hqTitle}
              </h3>
              <address className="not-italic text-sm leading-relaxed text-slate-300 space-y-0.5 mb-4">
                <p>{SITE_CONFIG.contact.addressLine1}</p>
                <p>{SITE_CONFIG.contact.addressLine2}</p>
                <p>{SITE_CONFIG.contact.addressLine3}</p>
              </address>
              <div className="space-y-1">
                <p>
                  <a
                    href={`tel:${SITE_CONFIG.contact.phoneDisplay.replace(/[^+\d]/g, '')}`}
                    className="text-sm font-semibold text-[#00C2FF] hover:text-white transition-colors tabular-nums"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="text-sm text-slate-300 hover:text-[#00C2FF] transition-colors"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Primary Footer Navigation Row */}
          <div className="py-7 border-b border-white/15 flex flex-wrap items-center justify-between gap-6 text-sm font-medium text-slate-200">
            <Link href="/" className="hover:text-[#00C2FF] transition-colors">
              Home
            </Link>
            <Link href="/portfolio" className="hover:text-[#00C2FF] transition-colors">
              Portfolio
            </Link>
            <Link href="/about" className="hover:text-[#00C2FF] transition-colors">
              About
            </Link>
            <a
              href={SITE_CONFIG.social.medium}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#00C2FF] transition-colors"
            >
              Medium
            </a>
            <Link href="/contact" className="hover:text-[#00C2FF] transition-colors">
              Contact
            </Link>
          </div>

          {/* Service Links Row */}
          <div className="py-7 border-b border-white/15 flex flex-wrap items-center justify-between gap-5 text-sm">
            <div className="flex items-center gap-6 shrink-0">
              <span className="font-semibold text-[#00C2FF]">Service</span>
              <span className="h-5 w-px bg-white/25" aria-hidden="true" />
            </div>
            <div className="flex-1 flex flex-wrap items-center justify-between gap-4 text-slate-200">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="hover:text-[#00C2FF] transition-colors whitespace-nowrap"
                >
                  {service.shortTitle}
                </Link>
              ))}
            </div>
          </div>

          {/* Copyright & Social Links */}
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm font-semibold text-slate-300">
              &copy; Copyright {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}
            </p>
            <div className="flex items-center gap-5 text-white">
              <a
                href={SITE_CONFIG.social.medium}
                target="_blank"
                rel="noreferrer"
                aria-label="Medium"
                className="p-1.5 rounded-lg hover:text-[#00C2FF] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <circle cx="7" cy="12" r="5" />
                  <ellipse cx="15.5" cy="12" rx="2.5" ry="4.5" />
                  <ellipse cx="20.5" cy="12" rx="1" ry="4" />
                </svg>
              </a>
              <a
                href={SITE_CONFIG.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-1.5 rounded-lg hover:text-[#00C2FF] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                </svg>
              </a>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="p-1.5 rounded-lg hover:text-[#00C2FF] transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick-Chat Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Digilab by Haltev on WhatsApp"
        className="fixed bottom-4 right-4 z-40 w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg shadow-black/20 flex items-center justify-center transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066FF]"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </>
  );
}
