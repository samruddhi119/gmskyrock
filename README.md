# GM SkyRock LLP — HVAC Contracting Website

Modern, responsive React + Vite + Tailwind CSS website for **GM SkyRock LLP** (HVAC Contractor, Kothrud, Pune).

## Quick Customization

All business details, contact numbers, operating regions, services, project slots, and testimonials are centralized in:

- `src/config/siteConfig.js`

### Replacing the Company Logo with Your Business Card Logo
1. Crop your official **GM SkyRock LLP** logo from your business card and save it as `public/assets/logo.png` (or `.svg` / `.webp`).
2. In `src/config/siteConfig.js`, update `company.logoImage` from `null` to `'/assets/logo.png'`.

### Connecting the Enquiry Form Backend
In `src/config/siteConfig.js`, set `company.enquiryEndpoint` to your Formspree, Web3Forms, or backend API URL. Until an endpoint is configured, validated enquiries display a transparent notice with one-click **Send via WhatsApp** and **Send via Email** buttons pre-filled with the customer's inputs.

## Scripts

```bash
npm install
npm run dev
npm run build
```
