import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Wrench } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-surface px-4 py-20">
      <div className="max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-card sm:p-10">
        <span className="inline-block rounded-full bg-accent-red/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-accent-red">
          Error 404
        </span>
        <h1 className="mt-4 font-heading text-3xl font-extrabold text-navy sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          The page you are looking for does not exist or may have been moved. Use the buttons below
          to return to GM SkyRock LLP&rsquo;s homepage or services directory.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-light"
          >
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-navy hover:bg-surface"
          >
            <Wrench className="h-4 w-4 text-accent-orange" />
            <span>Explore Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
