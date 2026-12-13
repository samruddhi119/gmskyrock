import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Info } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Testimonials() {
  const items = siteConfig.testimonials;
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  const current = items[activeIndex];

  return (
    <section className="bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full bg-skybrand-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-skybrand-dark">
            Client Feedback Section
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            What Our Customers Say
          </h2>
        </div>

        <div className="mx-auto mt-6 flex max-w-2xl items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-900 sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent-orangeDark" />
          <p>
            <strong>Sample Testimonial Placeholders:</strong> These layout cards are placeholders
            ready for your verified client reviews in{' '}
            <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">siteConfig.js</code>.
          </p>
        </div>

        <div className="relative mt-8 rounded-2xl border border-slate-200 bg-white p-7 shadow-card sm:p-10">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
              {Array.from({ length: current.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-5 w-5 fill-accent-orange text-accent-orange"
                  aria-hidden="true"
                />
              ))}
            </div>
            {current.isSample && (
              <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                Sample Template
              </span>
            )}
          </div>

          <blockquote className="mt-6 text-base leading-relaxed text-charcoal sm:text-xl">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-7 flex flex-col justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-heading text-base font-bold text-navy">{current.name}</p>
              <p className="text-sm text-slate-500">
                {current.company} •{' '}
                <span className="font-medium text-skybrand-dark">{current.projectType}</span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy transition-colors hover:bg-navy hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy transition-colors hover:bg-navy hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-5 flex justify-center gap-2">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show testimonial ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx === activeIndex ? 'w-7 bg-accent-orange' : 'w-2.5 bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
