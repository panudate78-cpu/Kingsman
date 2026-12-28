# Kingsman Landscaping

A config-driven React 19, Vite, TypeScript and Tailwind CSS v4 website for Kingsman Landscaping in Kingston, Surrey.

## Run and build

```bash
npm install
npm run dev
npm run build
```

The production build uses `vite-plugin-singlefile` and `BrowserRouter` for clean, crawlable URLs. Vercel uses the SPA fallback in `vercel.json` to serve `index.html` for application routes; other static hosts need an equivalent fallback to `index.html`.

## Content configuration

| Content | File |
| --- | --- |
| Business details, contact information, hours and form settings | `src/config/business.ts` |
| Photography and image slots | `src/config/images.ts` |
| Services | `src/config/services.ts` |
| Projects, galleries and comparison images | `src/config/projects.ts` |
| Customer reviews and profile links | `src/config/reviews.ts` |
| Service areas | `src/config/serviceAreas.ts` |
| Homepage and About page copy | `src/config/content.ts` |
| Navigation, page metadata and production domain | `src/config/site.ts` |

The colour palette is defined in `src/index.css` under `@theme`.

## Photography

The current photography is imported from `src/assets/photos/` and registered centrally in `src/config/images.ts`. Replace the imported files or update the relevant `src`, `webp`, `avif`, `srcSet` and `alt` values to change a photograph without redesigning the page.

The project previews use AI-generated imagery and are labelled accordingly; they are not verified as completed Kingsman Landscaping projects. Replace those images with genuine project photographs and update the disclosure when supplying real work.

Recommended image ratios are 4:3 for most photography, 4:5 for portrait images and 16:10 for before-and-after comparisons. Use descriptive alt text for the final photograph.

## Enquiries

`src/config/business.ts` contains the optional `VITE_ENQUIRY_ENDPOINT` setting. When an endpoint is configured, the quote form submits the enquiry and photographs to that endpoint. Without an endpoint, the form validates the details and offers the business phone number and direct contact links rather than claiming that an enquiry was sent.

## SEO and legal pages

Page metadata is managed in `src/config/site.ts` and `src/components/seo/SEO.tsx`. Each page has a unique title, description, canonical URL, Open Graph and Twitter metadata, plus LocalBusiness, WebSite and relevant breadcrumb or service structured data. Service-detail metadata is generated from `src/config/services.ts`. The production domain is `https://kingsmanlandscaping.co.uk`; `public/sitemap.xml` includes the main pages and every service-detail URL, and `public/robots.txt` points to it. The 404 page is marked `noindex`. Privacy and cookie content lives in `src/pages/LegalPages.tsx`.
