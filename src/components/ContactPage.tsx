'use client';

import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SERVICES, SITE_CONFIG } from '../data/siteConfig';
import { ContactFormInput, validateContactForm } from '../utils/portfolioFilters';

interface ContactPageProps {
  preselectedService?: string;
}

const BUDGET_OPTIONS = [
  'Under $15,000',
  '$15,000 - $35,000',
  '$35,000 - $75,000',
  '$75,000+',
  'Not sure yet — need discovery',
];

export function ContactPage({ preselectedService }: ContactPageProps) {
  const [form, setForm] = useState<ContactFormInput>({
    fullName: '',
    email: '',
    company: '',
    service: preselectedService || SERVICES[1].title,
    budget: BUDGET_OPTIONS[1],
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submittedData, setSubmittedData] = useState<ContactFormInput | null>(null);

  const whatsappHref = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappPrefill,
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedData(form);
  };

  return (
    <div className="bg-[#FAFBFD] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-semibold text-[#0066FF] mb-2">Free Consultation</p>
              <h1
                className="font-display font-extrabold text-3xl sm:text-5xl text-[#0F172A] tracking-tight leading-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                Let&apos;s Talk about your next product.
              </h1>
              <p className="text-base text-[#475569] leading-relaxed">
                Tell us what you are building or modernizing. Our engineering leads will review your
                goals and respond within one business day.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#0066FF] mt-0.5 shrink-0" />
                <div>
                  <h2 className="font-display font-bold text-sm text-[#0F172A]">
                    {SITE_CONFIG.contact.hqTitle}
                  </h2>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {SITE_CONFIG.contact.addressLine1}
                    <br />
                    {SITE_CONFIG.contact.addressLine2}
                    <br />
                    {SITE_CONFIG.contact.addressLine3}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <Phone className="w-5 h-5 text-[#0066FF] shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneDisplay.replace(/[^+\d]/g, '')}`}
                  className="text-sm font-semibold text-[#0F172A] hover:text-[#0066FF] tabular-nums"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3.5">
                <Mail className="w-5 h-5 text-[#0066FF] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="text-sm font-semibold text-[#0F172A] hover:text-[#0066FF]"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat Directly via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-6 sm:p-9">
              {submittedData ? (
                <div className="py-6 space-y-5" role="status" aria-live="polite">
                  <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] text-[#0066FF] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="font-display font-extrabold text-2xl text-[#0F172A] mb-2">
                      Inquiry Received — Thank You, {submittedData.fullName}!
                    </h2>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      We have logged your consultation request for{' '}
                      <strong className="text-[#0F172A]">{submittedData.company}</strong> regarding{' '}
                      <strong className="text-[#0066FF]">{submittedData.service}</strong>. Our
                      solution architect will reach out to{' '}
                      <span className="font-medium text-[#0F172A]">{submittedData.email}</span>{' '}
                      shortly.
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 text-xs text-[#475569] space-y-1">
                    <p>
                      <strong className="text-[#0F172A]">Estimated Budget:</strong>{' '}
                      {submittedData.budget}
                    </p>
                    <p>
                      <strong className="text-[#0F172A]">Summary:</strong> {submittedData.message}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setForm({
                        fullName: '',
                        email: '',
                        company: '',
                        service: SERVICES[1].title,
                        budget: BUDGET_OPTIONS[1],
                        message: '',
                      });
                    }}
                    className="px-5 py-2.5 rounded-xl border border-slate-200 hover:border-[#0066FF] text-sm font-semibold text-[#0F172A] hover:text-[#0066FF] transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g. Andi Pratama"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:border-[#0066FF]"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="andi@company.co.id"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:border-[#0066FF]"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                      >
                        Company / Organization
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="PT Nusantara Digital"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:border-[#0066FF]"
                      />
                      {errors.company && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.company}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                      >
                        Service Needed
                      </label>
                      <select
                        id="contact-service"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0F172A] focus:outline-none focus:border-[#0066FF]"
                      >
                        {SERVICES.map((svc) => (
                          <option key={svc.slug} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.service}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      Estimated Budget Range
                    </label>
                    <select
                      id="contact-budget"
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0F172A] focus:outline-none focus:border-[#0066FF]"
                    >
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your goals, target timeline, and platform requirements (Web, iOS, Android, AI)..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm text-[#0F172A] focus:outline-none focus:border-[#0066FF]"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#0066FF] hover:bg-[#0052CC] active:scale-[0.99] text-white font-semibold text-sm shadow-md shadow-[#0066FF]/20 transition-all cursor-pointer"
                  >
                    Send Project Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
