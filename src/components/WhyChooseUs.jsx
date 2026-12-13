import React from 'react';
import { siteConfig } from '../config/siteConfig';
import IconMapper from './IconMapper';

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-accent-orange/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent-orangeDark">
            Contractor Standards
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Why Choose Our HVAC Services?
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Built for mechanical consultants, plant engineers, and commercial developers who value
            clean fabrication, thermal integrity, and dependable execution.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.whyChooseUs.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-slate-200/80 bg-surface/50 p-6 transition-all duration-300 hover:bg-white hover:border-skybrand/40 hover:shadow-card"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white shadow-sm transition-colors group-hover:bg-skybrand">
                <IconMapper name={feature.iconName} className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-navy">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
