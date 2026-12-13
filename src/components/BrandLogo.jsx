import React from 'react';
import { siteConfig } from '../config/siteConfig';

/**
 * Displays the uploaded company logo if configured in siteConfig.company.logoImage,
 * or renders a clean geometric HVAC brand mark + GM SkyRock LLP wordmark using
 * the official brand palette (Navy, Sky Blue, Orange, Red).
 */
export default function BrandLogo({ variant = 'light', className = '' }) {
  const isDarkBg = variant === 'dark';

  if (siteConfig.company.logoImage) {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        <img
          src={siteConfig.company.logoImage}
          alt={`${siteConfig.company.name} Logo`}
          className="h-11 w-auto object-contain"
        />
        <div className="leading-tight">
          <span
            className={`block font-heading text-lg font-bold tracking-tight ${
              isDarkBg ? 'text-white' : 'text-navy'
            }`}
          >
            {siteConfig.company.name}
          </span>
          <span
            className={`block text-[11px] font-semibold uppercase tracking-wider ${
              isDarkBg ? 'text-skybrand-light/80' : 'text-accent-orange'
            }`}
          >
            {siteConfig.company.category}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy shadow-sm ring-1 ring-white/10">
        <svg
          viewBox="0 0 48 48"
          className="h-8 w-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M10 34V14L20 24L30 14V34"
            stroke="#2196F3"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M31 14L39 22L31 30"
            stroke="#FF8C32"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="37" cy="34" r="3.2" fill="#D32F2F" />
        </svg>
      </div>
      <div className="leading-tight">
        <span
          className={`block font-heading text-lg font-extrabold tracking-tight ${
            isDarkBg ? 'text-white' : 'text-navy'
          }`}
        >
          GM <span className="text-skybrand">SkyRock</span>{' '}
          <span className={isDarkBg ? 'text-white/90' : 'text-navy'}>LLP</span>
        </span>
        <span
          className={`block text-[11px] font-semibold uppercase tracking-widest ${
            isDarkBg ? 'text-accent-orange' : 'text-accent-red'
          }`}
        >
          {siteConfig.company.category}
        </span>
      </div>
    </div>
  );
}
