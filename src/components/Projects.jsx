import React, { useState } from 'react';
import { MapPin, Eye, X, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const CATEGORIES = [
  'All Projects',
  'Commercial Projects',
  'Industrial Projects',
  'Pipeline Fabrication',
  'Ducting Projects',
  'Thermal Insulation',
];

export default function Projects({ onEnquireService }) {
  const [selectedCategory, setSelectedCategory] = useState('All Projects');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? siteConfig.projects
      : siteConfig.projects.filter(
          (p) => p.category === selectedCategory || p.sector === selectedCategory
        );

  return (
    <section id="projects" className="bg-surface py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center rounded-full bg-skybrand-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-skybrand-dark">
              Project Portfolio
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Our Recent Projects
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600">
              Sample project portfolio slots configured in{' '}
              <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-xs text-navy">
                siteConfig.js
              </code>{' '}
              — replace with your actual site photographs and completed client handovers.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'bg-navy text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-skybrand hover:text-navy'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-navy/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {project.category}
                </span>
                {project.isPlaceholder && (
                  <span className="absolute right-3.5 top-3.5 rounded-full bg-accent-orange px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Editable Slot
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-accent-red" />
                  <span>{project.location}</span>
                </div>

                <h3 className="mt-2 font-heading text-lg font-bold text-navy">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.scope.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-surface px-2 py-1 text-[11px] font-medium text-navy"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-navy/20 bg-surface py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  <Eye className="h-4 w-4" />
                  <span>View Project</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/70 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-navy shadow hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={activeProject.image}
              alt={activeProject.title}
              className="aspect-[16/9] w-full object-cover"
            />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-skybrand-light px-3 py-1 text-xs font-semibold text-skybrand-dark">
                  {activeProject.category}
                </span>
                <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-slate-600">
                  {activeProject.sector}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-heading text-2xl font-bold text-navy"
              >
                {activeProject.title}
              </h3>

              <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-500">
                <MapPin className="h-4 w-4 text-accent-red" />
                <span>{activeProject.location}</span>
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {activeProject.description}
              </p>

              <div className="mt-5 rounded-xl bg-surface p-4">
                <h4 className="font-heading text-sm font-semibold text-navy">Scope of Work</h4>
                <ul className="mt-2.5 space-y-1.5">
                  {activeProject.scope.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-accent-orange" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const scopeTitle = activeProject.scope[0] || '';
                    setActiveProject(null);
                    if (onEnquireService && scopeTitle) {
                      onEnquireService(scopeTitle);
                    }
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="rounded-lg bg-accent-orange px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-orangeDark"
                >
                  Request Similar Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
