import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, FileText, Phone, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import IconMapper from '../components/IconMapper';
import CallToAction from '../components/CallToAction';

export default function ServicesPage({ onEnquireService }) {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const { services, company } = siteConfig;

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [hash]);

  const handleEnquire = (serviceTitle) => {
    if (onEnquireService) {
      onEnquireService(serviceTitle);
    }
    navigate('/contact');
  };

  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center rounded-full bg-skybrand/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-skybrand-light">
            {company.name} • Services &amp; Materials
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Dedicated HVAC, Ducting &amp; Insulation Solutions
          </h1>
          <p className="mt-4 max-w-3xl text-base text-slate-200 sm:text-lg">
            Explore our 9 specialized contracting and insulation material supply verticals across
            Maharashtra, Goa, and Andhra Pradesh.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-accent-orange hover:bg-accent-orange"
              >
                {service.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="divide-y divide-slate-200 bg-white">
        {services.map((service, index) => {
          const isReversed = index % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 py-14 sm:py-16 ${
                isReversed ? 'bg-surface/60' : 'bg-white'
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="grid items-center gap-10 lg:grid-cols-12">
                  <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}>
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                  </div>

                  <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : ''}`}>
                    <div className="inline-flex items-center gap-2 rounded-full bg-skybrand-light px-3 py-1 text-xs font-semibold uppercase tracking-wider text-skybrand-dark">
                      <IconMapper name={service.iconName} className="h-3.5 w-3.5" />
                      <span>{service.category}</span>
                    </div>

                    <h2 className="mt-3 font-heading text-2xl font-bold text-navy sm:text-3xl">
                      {service.title}
                    </h2>

                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {service.fullDescription}
                    </p>

                    <div className="mt-5 rounded-xl border border-slate-200/80 bg-white p-5">
                      <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-navy">
                        Key Scope &amp; Capabilities
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {service.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-charcoal">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-orange" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleEnquire(service.title)}
                        className="inline-flex items-center gap-2 rounded-lg bg-accent-orange px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-orangeDark"
                      >
                        <FileText className="h-4 w-4" />
                        <span>Enquire for {service.shortTitle}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      <a
                        href={company.phones[0].href}
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-navy hover:border-navy hover:bg-surface"
                      >
                        <Phone className="h-4 w-4 text-skybrand" />
                        <span>Call {company.phones[0].raw}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CallToAction />
    </>
  );
}
