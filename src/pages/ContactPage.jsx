import React, { useEffect } from 'react';
import Contact from '../components/Contact';
import { siteConfig } from '../config/siteConfig';

export default function ContactPage({ preselectedService }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center rounded-full bg-skybrand/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-skybrand-light">
            Get in Touch
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Contact {siteConfig.company.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
            Reach out for site inspections, BOQ quotations, or insulation material enquiries across{' '}
            {siteConfig.company.operatingRegions.join(', ')}.
          </p>
        </div>
      </section>

      <Contact preselectedService={preselectedService} />
    </>
  );
}
