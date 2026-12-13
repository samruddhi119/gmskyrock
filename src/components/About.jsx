import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function About({ showLearnMore = true }) {
  const { about, company } = siteConfig;

  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl bg-surface shadow-card">
              <img
                src={about.image}
                alt="GM SkyRock LLP HVAC engineers inspecting ductwork and mechanical schematics"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="border-t border-slate-100 bg-navy p-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-orange">
                  Headquartered in Pune
                </p>
                <p className="mt-1 text-sm font-medium text-slate-100">
                  {company.address.line1} {company.address.line2}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {about.editableStats.map((stat) => (
                <div
                  key={stat.label}
                  className={`rounded-xl border p-4 ${
                    stat.isActual
                      ? 'border-slate-200 bg-surface'
                      : 'border-dashed border-amber-300 bg-amber-50/50'
                  }`}
                >
                  <p className="font-heading text-base font-bold text-navy sm:text-lg">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-skybrand-light px-3 py-1 text-xs font-semibold uppercase tracking-wider text-skybrand-dark">
              About {company.name}
            </span>

            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {about.heading}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {about.description}
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {about.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className={`rounded-xl border p-5 transition-shadow hover:shadow-card ${
                    pillar.isPlaceholder
                      ? 'border-dashed border-amber-300 bg-amber-50/40'
                      : 'border-slate-200 bg-surface/60'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {pillar.isPlaceholder ? (
                      <Info className="h-5 w-5 shrink-0 text-accent-orange" />
                    ) : (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-skybrand" />
                    )}
                    <h3 className="font-heading text-base font-semibold text-navy">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.text}</p>
                </div>
              ))}
            </div>

            {showLearnMore && (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-surface"
                >
                  <span>Discuss Your Project</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
