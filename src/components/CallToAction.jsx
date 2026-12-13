import React from 'react';
import { Phone, FileText } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function CallToAction() {
  const primaryPhone = siteConfig.company.phones[0];

  const scrollToContact = (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20">
      <div className="absolute inset-0">
        <img
          src={siteConfig.hero.image}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/90 to-navy-dark/90" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
        <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-skybrand-light">
          Serving Maharashtra • Goa • Andhra Pradesh
        </span>
        <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Need Professional HVAC Services?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
          Get in touch with {siteConfig.company.name} today for reliable pipeline fabrication,
          ducting fabrication, industrial painting, kitchen exhaust, and thermal insulation
          solutions.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 rounded-lg bg-accent-orange px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-accent-orangeDark hover:-translate-y-0.5"
          >
            <FileText className="h-4 w-4" />
            <span>Request a Free Quote</span>
          </a>
          <a
            href={primaryPhone.href}
            className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
          >
            <Phone className="h-4 w-4 text-skybrand-light" />
            <span>Call Us Now ({primaryPhone.raw})</span>
          </a>
        </div>
      </div>
    </section>
  );
}
