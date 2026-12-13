import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileText, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Hero() {
  const { hero, company } = siteConfig;

  const scrollToContact = (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-navy-dark text-white"
    >
      <div className="absolute inset-0">
        <img
          src={hero.image}
          alt="Commercial and industrial HVAC plant room with insulated chilled water pipelines and steel ductwork"
          className="h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/85 to-navy-dark/65" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="animate-fade-up lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-skybrand/40 bg-skybrand/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-skybrand-light">
              <span className="h-2 w-2 rounded-full bg-accent-orange" />
              <span>{hero.eyebrow}</span>
            </div>

            <h1 className="mt-5 font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              {hero.heading}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {hero.subheading}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 rounded-lg bg-accent-orange px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-accent-orangeDark hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-accent-orange focus:ring-offset-2 focus:ring-offset-navy"
              >
                <FileText className="h-4 w-4" />
                <span>Request a Quote</span>
              </a>

              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:border-white/50 focus:outline-none focus:ring-2 focus:ring-skybrand"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-3 border-t border-white/15 pt-7 sm:grid-cols-3">
              {hero.trustIndicators.map((indicator) => (
                <div key={indicator} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-orange" />
                  <span className="text-sm font-medium text-slate-100">{indicator}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-skybrand-light">
                    Direct Contractor Desk
                  </p>
                  <h2 className="mt-1 font-heading text-lg font-bold text-white">
                    {company.name}
                  </h2>
                </div>
                <span className="rounded-md bg-accent-red px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  {company.category}
                </span>
              </div>

              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-300">Director</dt>
                  <dd className="mt-0.5 font-semibold text-white">{company.director}</dd>
                </div>

                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-300">
                    Direct Phone / WhatsApp
                  </dt>
                  <dd className="mt-1 space-y-1.5">
                    {company.phones.map((phone) => (
                      <a
                        key={phone.raw}
                        href={phone.href}
                        className="flex items-center gap-2 font-semibold text-white hover:text-accent-orange transition-colors"
                      >
                        <Phone className="h-4 w-4 text-skybrand" />
                        <span>{phone.display}</span>
                      </a>
                    ))}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-300">
                    Operating Regions
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {company.operatingRegions.map((region) => (
                      <span
                        key={region}
                        className="inline-flex items-center gap-1 rounded-md bg-navy/80 px-2.5 py-1 text-xs font-medium text-skybrand-light border border-white/10"
                      >
                        <MapPin className="h-3 w-3 text-accent-orange" />
                        {region}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <a
                href="#contact"
                onClick={scrollToContact}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-skybrand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-skybrand-dark"
              >
                <span>Schedule Site Discussion</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
