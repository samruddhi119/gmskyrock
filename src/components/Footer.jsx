import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { siteConfig } from '../config/siteConfig';

export default function Footer() {
  const { company, services } = siteConfig;

  return (
    <footer className="bg-navy-dark text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo variant="dark" />
            <p className="text-sm leading-relaxed text-slate-300/90">
              {company.name} is a specialized HVAC engineering and contracting firm led by{' '}
              <span className="text-white font-medium">{company.director}</span>, delivering
              pipeline fabrication, ducting, industrial painting, kitchen exhaust, and thermal
              insulation solutions.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {company.operatingRegions.map((region) => (
                <span
                  key={region}
                  className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-skybrand-light"
                >
                  {region}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-accent-orange transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent-orange transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-accent-orange transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-accent-orange transition-colors">
                  Projects Portfolio
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent-orange transition-colors">
                  Contact &amp; Request Quote
                </Link>
              </li>
            </ul>
            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Social Channels
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {company.socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    title={
                      social.placeholder
                        ? `${social.name} link (update in siteConfig.js)`
                        : social.name
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2.5 py-1 text-xs text-slate-300 hover:border-skybrand hover:text-white transition-colors"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Our Core Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="hover:text-accent-orange transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              {company.phones.map((phone) => (
                <li key={phone.raw} className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-orange" />
                  <div>
                    <a
                      href={phone.href}
                      className="font-medium text-white hover:text-accent-orange transition-colors"
                    >
                      {phone.display}
                    </a>
                    <span className="block text-xs text-slate-400">{phone.label}</span>
                  </div>
                </li>
              ))}
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-skybrand" />
                <a
                  href={`mailto:${company.email}`}
                  className="hover:text-accent-orange transition-colors break-all"
                >
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-skybrand" />
                <a
                  href={company.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-orange transition-colors"
                >
                  {company.website}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-red" />
                <span className="text-xs leading-relaxed text-slate-300">
                  {company.address.full}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 {company.name}. All Rights Reserved.</p>
          <p>
            Director: <span className="text-slate-200">{company.director}</span> • Kothrud, Pune,
            Maharashtra
          </p>
        </div>
      </div>
    </footer>
  );
}
