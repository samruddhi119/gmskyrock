import { siteConfig } from '../config/siteConfig.js';

/**
 * Validates enquiry form fields and returns an errors map keyed by field name.
 */
export function validateEnquiryForm(values) {
  const errors = {};

  if (!values.fullName || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const cleanPhone = (values.phone || '').replace(/[\s\-()]/g, '');
  if (!cleanPhone || !/^(\+?\d{10,15})$/.test(cleanPhone)) {
    errors.phone = 'Please enter a valid 10-to-15 digit phone or WhatsApp number.';
  }

  const email = (values.email || '').trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.serviceRequired) {
    errors.serviceRequired = 'Please select the service you require.';
  }

  if (!values.projectType) {
    errors.projectType = 'Please select a project type.';
  }

  if (!values.projectLocation || values.projectLocation.trim().length < 2) {
    errors.projectLocation = 'Please enter the project city or site location.';
  }

  if (!values.details || values.details.trim().length < 10) {
    errors.details = 'Please share brief project details (at least 10 characters).';
  }

  return errors;
}

/**
 * Builds pre-filled WhatsApp and mailto URLs from validated enquiry details.
 */
export function buildDirectEnquiryLinks(values) {
  const summaryLines = [
    `Hello ${siteConfig.company.name},`,
    '',
    'New Project Enquiry:',
    `Name: ${values.fullName}`,
    `Phone: ${values.phone}`,
    `Email: ${values.email}`,
    `Service Required: ${values.serviceRequired}`,
    `Project Type: ${values.projectType}`,
    `Project Location: ${values.projectLocation}`,
    `Project Details: ${values.details}`,
  ];
  const body = summaryLines.join('\n');

  const whatsappUrl = `https://wa.me/${siteConfig.company.whatsapp.number}?text=${encodeURIComponent(
    body
  )}`;

  const subject = `HVAC Enquiry: ${values.serviceRequired} - ${values.projectLocation}`;
  const mailtoUrl = `mailto:${siteConfig.company.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  return { whatsappUrl, mailtoUrl };
}

/**
 * Submits enquiry to configured backend endpoint if present.
 * Never fabricates a fake submission success when no endpoint is connected.
 */
export async function submitEnquiry(values) {
  const endpoint = siteConfig.company.enquiryEndpoint?.trim();

  if (!endpoint) {
    return {
      status: 'no-backend',
      message:
        'Online form backend is not connected yet. Your enquiry has NOT been transmitted automatically—please send it directly in one click via WhatsApp or Email below.',
    };
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...values,
      company: siteConfig.company.name,
      submittedAt: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    throw new Error(`Submission failed with status ${response.status}.`);
  }

  return {
    status: 'submitted',
    message:
      'Thank you! Your HVAC project enquiry has been submitted to GM SkyRock LLP. Our team will get back to you shortly.',
  };
}
