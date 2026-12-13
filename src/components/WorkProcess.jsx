import React from 'react';
import { siteConfig } from '../config/siteConfig';
import IconMapper from './IconMapper';

export default function WorkProcess() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-skybrand-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-skybrand-dark">
            Execution Methodology
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            How We Work
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            A structured four-step contracting workflow from initial BOQ review to site execution
            and post-installation support.
          </p>
        </div>

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-skybrand via-accent-orange to-navy"
          />

          <div className="grid gap-8 lg:grid-cols-4">
            {siteConfig.workProcess.map((item, idx) => (
              <div key={item.step} className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center">
                {idx < siteConfig.workProcess.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="absolute left-9 top-20 bottom-[-2rem] w-0.5 bg-slate-200 lg:hidden"
                  />
                )}

                <div className="relative z-10 flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-skybrand/30 bg-white shadow-card">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-accent-orange">
                    Step {item.step}
                  </span>
                  <IconMapper name={item.iconName} className="mt-1 h-6 w-6 text-navy" />
                </div>

                <div className="pt-1 lg:pt-2">
                  <h3 className="font-heading text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
