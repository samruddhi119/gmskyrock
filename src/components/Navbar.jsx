import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, FileText } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { siteConfig } from '../config/siteConfig';

const navLinks = [
  { label: 'Home', path: '/', sectionId: 'home' },
  { label: 'About Us', path: '/#about', sectionId: 'about' },
  { label: 'Services', path: '/services', sectionId: 'services' },
  { label: 'Projects', path: '/projects', sectionId: 'projects' },
  { label: 'Contact Us', path: '/#contact', sectionId: 'contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);

      if (location.pathname === '/') {
        const sections = ['contact', 'projects', 'services', 'about', 'home'];
        for (const id of sections) {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= 130) {
              setActiveSection(id);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === '/services') {
      setActiveSection('services');
    } else if (location.pathname === '/projects') {
      setActiveSection('projects');
    } else if (location.pathname === '/about') {
      setActiveSection('about');
    } else if (location.pathname === '/contact') {
      setActiveSection('contact');
    } else if (location.pathname === '/' && !location.hash) {
      setActiveSection('home');
    }
    setMenuOpen(false);
  }, [location]);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setMenuOpen(false);

    if (item.path.startsWith('/#')) {
      const targetId = item.path.slice(2);
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
      setActiveSection(targetId);
      return;
    }

    if (item.path === '/' && location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('home');
      return;
    }

    navigate(item.path);
  };

  const handleQuoteClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/80'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      <div className="hidden lg:block bg-navy text-white text-xs py-1.5">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-4 text-slate-200">
            <span>{siteConfig.company.tagline}</span>
            <span className="text-slate-500">|</span>
            <span>
              Serving:{' '}
              <strong className="text-white font-medium">
                {siteConfig.company.operatingRegions.join(' • ')}
              </strong>
            </span>
          </div>
          <div className="flex items-center gap-5">
            {siteConfig.company.phones.map((phone) => (
              <a
                key={phone.raw}
                href={phone.href}
                className="inline-flex items-center gap-1.5 text-slate-200 hover:text-accent-orange transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-skybrand" />
                <span>{phone.display}</span>
              </a>
            ))}
            <a
              href={`mailto:${siteConfig.company.email}`}
              className="text-slate-200 hover:text-accent-orange transition-colors"
            >
              {siteConfig.company.email}
            </a>
          </div>
        </div>
      </div>

      <nav
        aria-label="Main Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6"
      >
        <Link to="/" aria-label={`${siteConfig.company.name} Home`} className="shrink-0">
          <BrandLogo variant="light" />
        </Link>

        <ul className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <li key={item.label}>
                <a
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-navy font-semibold bg-skybrand-light/70'
                      : 'text-charcoal hover:text-navy hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full bg-accent-orange" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="/#contact"
            onClick={handleQuoteClick}
            className="inline-flex items-center gap-2 rounded-lg bg-accent-orange px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-orangeDark hover:shadow focus:outline-none focus:ring-2 focus:ring-accent-orange focus:ring-offset-2"
          >
            <FileText className="h-4 w-4" />
            <span>Get a Free Quote</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-lg p-2 text-navy hover:bg-slate-100 md:hidden focus:outline-none focus:ring-2 focus:ring-skybrand"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden">
          <ul className="space-y-1">
            {navLinks.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <li key={item.label}>
                  <a
                    href={item.path}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`block rounded-lg px-3 py-2.5 text-base font-medium ${
                      isActive
                        ? 'bg-skybrand-light text-navy font-semibold'
                        : 'text-charcoal hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
            <a
              href="/#contact"
              onClick={handleQuoteClick}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent-orange px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-accent-orangeDark"
            >
              <FileText className="h-4 w-4" />
              <span>Get a Free Quote</span>
            </a>
            <div className="grid grid-cols-2 gap-2">
              {siteConfig.company.phones.map((phone) => (
                <a
                  key={phone.raw}
                  href={phone.href}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2.5 text-xs font-semibold text-navy hover:bg-slate-50"
                >
                  <Phone className="h-3.5 w-3.5 text-skybrand" />
                  <span>{phone.raw}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
