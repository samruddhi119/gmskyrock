import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Projects from '../components/Projects';
import CallToAction from '../components/CallToAction';
import { siteConfig } from '../config/siteConfig';

export default function ProjectsPage({ onEnquireService }) {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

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
            {siteConfig.company.name} Portfolio
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Projects &amp; Contracting Capabilities
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
            Filter project showcases by sector or work category across{' '}
            {siteConfig.company.operatingRegions.join(', ')}.
          </p>
        </div>
      </section>

      <Projects onEnquireService={handleEnquire} />
      <CallToAction />
    </>
  );
}
