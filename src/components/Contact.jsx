import React, { useEffect, useState } from 'react';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Send,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Globe,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  validateEnquiryForm,
  buildDirectEnquiryLinks,
  submitEnquiry,
} from '../services/enquiryService';

const INITIAL_VALUES = {
  fullName: '',
  phone: '',
  email: '',
  serviceRequired: '',
  projectType: 'Commercial',
  projectLocation: '',
  details: '',
};

export default function Contact({ preselectedService = '' }) {
  const { company, services } = siteConfig;
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionState, setSubmissionState] = useState(null);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, serviceRequired: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submissionState) {
      setSubmissionState(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateEnquiryForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmissionState({
        type: 'error',
        message: 'Please fix the highlighted fields before sending your enquiry.',
      });
      return;
    }

    setSubmitting(true);
    setSubmissionState(null);

    try {
      const result = await submitEnquiry(values);
      if (result.status === 'submitted') {
        setSubmissionState({
          type: 'success',
          message: result.message,
        });
        setValues(INITIAL_VALUES);
      } else {
        const directLinks = buildDirectEnquiryLinks(values);
        setSubmissionState({
          type: 'no-backend',
          message: result.message,
          directLinks,
        });
      }
    } catch (err) {
      setSubmissionState({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to submit enquiry right now. Please contact us via phone or WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectUrl = `https://wa.me/${company.whatsapp.number}?text=${encodeURIComponent(
    company.whatsapp.defaultMessage
  )}`;

  return (
    <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full bg-skybrand-light px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-skybrand-dark">
            Request a Quotation
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Let&rsquo;s Discuss Your HVAC Requirements
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Share your project location, service scope, or BOQ details with {company.name} for a
            prompt site inspection and quotation.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-surface p-6 sm:p-7">
              <h3 className="font-heading text-xl font-bold text-navy">Contact Details</h3>
              <p className="mt-1 text-sm text-slate-600">
                Director: <strong className="text-navy">{company.director}</strong>
              </p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
                    <Phone className="h-5 w-5 text-accent-orange" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Phone Numbers (Click to Call)
                    </p>
                    <div className="mt-1 space-y-1">
                      {company.phones.map((phone) => (
                        <a
                          key={phone.raw}
                          href={phone.href}
                          className="block font-semibold text-navy hover:text-skybrand-dark transition-colors"
                        >
                          {phone.display}{' '}
                          <span className="text-xs font-normal text-slate-500">
                            ({phone.label})
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-white">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      WhatsApp Business
                    </p>
                    <a
                      href={whatsappDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 font-semibold text-navy hover:text-[#1EBE5D] transition-colors"
                    >
                      <span>{company.whatsapp.display}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-skybrand text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${company.email}`}
                      className="mt-1 block font-semibold text-navy hover:text-skybrand-dark transition-colors break-all"
                    >
                      {company.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-red text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Office Address
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-700">{company.address.full}</p>
                    <p className="mt-1.5 text-xs font-semibold text-skybrand-dark">
                      Service Regions: {company.operatingRegions.join(', ')}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-700 text-white">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Business Hours
                    </p>
                    <p className="mt-1 text-slate-700">{company.businessHours}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-light text-white">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Website
                    </p>
                    <a
                      href={company.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 font-semibold text-navy hover:text-skybrand-dark"
                    >
                      <span>{company.website}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-surface shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                <span className="font-heading text-sm font-semibold text-navy">
                  Kothrud, Pune Office Location
                </span>
                <a
                  href={company.address.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-skybrand-dark hover:underline"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <iframe
                title="GM SkyRock LLP Kothrud Pune Office Map"
                src={company.address.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 w-full border-0"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8"
            >
              <h3 className="font-heading text-xl font-bold text-navy">
                Project Enquiry &amp; Quotation Form
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                All fields marked with <span className="text-accent-red">*</span> are required.
              </p>

              {submissionState && (
                <div
                  role="alert"
                  className={`mt-5 rounded-xl border p-4 text-sm ${
                    submissionState.type === 'success'
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : submissionState.type === 'no-backend'
                      ? 'border-amber-300 bg-amber-50 text-amber-950'
                      : 'border-red-300 bg-red-50 text-red-900'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {submissionState.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent-orangeDark" />
                    )}
                    <div className="space-y-3">
                      <p className="font-medium leading-relaxed">{submissionState.message}</p>
                      {submissionState.directLinks && (
                        <div className="flex flex-wrap gap-2.5">
                          <a
                            href={submissionState.directLinks.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1EBE5D]"
                          >
                            <MessageCircle className="h-4 w-4" />
                            <span>Send via WhatsApp</span>
                          </a>
                          <a
                            href={submissionState.directLinks.mailtoUrl}
                            className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-navy-light"
                          >
                            <Mail className="h-4 w-4" />
                            <span>Send via Email</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-semibold text-navy">
                    Full Name <span className="text-accent-red">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={values.fullName}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? 'border-accent-red focus:ring-accent-red/25'
                        : 'border-slate-300 focus:border-skybrand focus:ring-skybrand/25'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-accent-red">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-navy">
                    Phone / WhatsApp Number <span className="text-accent-red">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={handleChange}
                    placeholder="e.g. 9503252594"
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? 'border-accent-red focus:ring-accent-red/25'
                        : 'border-slate-300 focus:border-skybrand focus:ring-skybrand/25'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-accent-red">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-navy">
                    Email Address <span className="text-accent-red">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-accent-red focus:ring-accent-red/25'
                        : 'border-slate-300 focus:border-skybrand focus:ring-skybrand/25'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-accent-red">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="serviceRequired"
                    className="block text-sm font-semibold text-navy"
                  >
                    Service Required <span className="text-accent-red">*</span>
                  </label>
                  <select
                    id="serviceRequired"
                    name="serviceRequired"
                    value={values.serviceRequired}
                    onChange={handleChange}
                    className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 ${
                      errors.serviceRequired
                        ? 'border-accent-red focus:ring-accent-red/25'
                        : 'border-slate-300 focus:border-skybrand focus:ring-skybrand/25'
                    }`}
                  >
                    <option value="">Select a service...</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Complete Turnkey HVAC & Insulation Package">
                      Complete Turnkey HVAC &amp; Insulation Package
                    </option>
                  </select>
                  {errors.serviceRequired && (
                    <p className="mt-1 text-xs font-medium text-accent-red">
                      {errors.serviceRequired}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-sm font-semibold text-navy">
                    Project Type <span className="text-accent-red">*</span>
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={values.projectType}
                    onChange={handleChange}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-charcoal focus:border-skybrand focus:outline-none focus:ring-2 focus:ring-skybrand/25"
                  >
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Residential">Residential</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="projectLocation"
                    className="block text-sm font-semibold text-navy"
                  >
                    Project Location <span className="text-accent-red">*</span>
                  </label>
                  <input
                    id="projectLocation"
                    name="projectLocation"
                    type="text"
                    value={values.projectLocation}
                    onChange={handleChange}
                    placeholder="City / Industrial Area (e.g. Pune, Goa)"
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 ${
                      errors.projectLocation
                        ? 'border-accent-red focus:ring-accent-red/25'
                        : 'border-slate-300 focus:border-skybrand focus:ring-skybrand/25'
                    }`}
                  />
                  {errors.projectLocation && (
                    <p className="mt-1 text-xs font-medium text-accent-red">
                      {errors.projectLocation}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="details" className="block text-sm font-semibold text-navy">
                    Message / Project Details <span className="text-accent-red">*</span>
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={4}
                    value={values.details}
                    onChange={handleChange}
                    placeholder="Describe your ducting, pipeline fabrication, painting, kitchen exhaust, or insulation material requirements..."
                    className={`mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-charcoal focus:outline-none focus:ring-2 ${
                      errors.details
                        ? 'border-accent-red focus:ring-accent-red/25'
                        : 'border-slate-300 focus:border-skybrand focus:ring-skybrand/25'
                    }`}
                  />
                  {errors.details && (
                    <p className="mt-1 text-xs font-medium text-accent-red">{errors.details}</p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-500">
                  Or call directly:{' '}
                  <a href={company.phones[0].href} className="font-semibold text-navy underline">
                    {company.phones[0].raw}
                  </a>
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-orange px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-orangeDark disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-accent-orange focus:ring-offset-2"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Sending...' : 'Send Enquiry'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
