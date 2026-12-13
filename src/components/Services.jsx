import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import IconMapper from './IconMapper';

export default function Services({ onEnquireService }) {
  const { services } = siteConfig;

  return (
    <section id="services" className="bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-skybrand-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-skybrand-dark">
            Specialized Contracting &amp; Supply
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Our Core HVAC, Ducting &amp; Insulation Services
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            End-to-end mechanical fabrication, protective coatings, kitchen exhaust engineering, and
            thermal/acoustic insulation supply &amp; application.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/75 via-transparent to-transparent" />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-navy/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                  {service.category}
                </span>
                <div className="absolute bottom-3 left-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-accent-orange text-white shadow-md">
                  <IconMapper name={service.iconName} className="h-5 w-5" />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-lg font-bold text-navy group-hover:text-skybrand-dark transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.shortDescription}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-skybrand-dark hover:text-navy transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      if (onEnquireService) {
                        onEnquireService(service.title);
                      }
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="rounded-lg bg-surface px-3 py-1.5 text-xs font-semibold text-navy hover:bg-accent-orange hover:text-white transition-colors"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-lg bg-navy px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-navy-light"
          >
            <span>View Dedicated Service Specifications</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
