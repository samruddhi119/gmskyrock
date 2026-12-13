import React, { useEffect } from 'react';
import About from '../components/About';
import WhyChooseUs from '../components/WhyChooseUs';
import WorkProcess from '../components/WorkProcess';
import CallToAction from '../components/CallToAction';
import { siteConfig } from '../config/siteConfig';

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <section className="bg-navy py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center rounded-full bg-skybrand/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-skybrand-light">
            Company Profile
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            About {siteConfig.company.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
            HVAC engineering, ducting fabrication, pipeline fabrication, industrial coatings, and
            thermal insulation contracting led by {siteConfig.company.director}.
          </p>
        </div>
      </section>

      <About showLearnMore={false} />
      <WhyChooseUs />
      <WorkProcess />
      <CallToAction />
    </>
  );
}
