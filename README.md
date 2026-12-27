# Kingsman Landscaping — Premium Landscaping Website

Built with **React 19 + Vite + TypeScript + Tailwind CSS v4**.
Light, editorial design palette: warm white `#FAFAF7`, soft ivory `#F3F2EC`, charcoal `#242824`, botanical green `#385747`, sage `#A7B8A4`, borders `#E5E7E2`.

---

## Quick commands

```bash
npm install
npm run dev      # local development server
npm run build    # builds dist/index.html (single-file bundle) + public/ assets
```

The build uses `vite-plugin-singlefile` (preconfigured in `vite.config.ts`) and `HashRouter` so that:
- the served `dist/index.html` works immediately without server-side route rewriting, and
- routes such as `/#/`, `/#/about`, `/#/services`, `/#/services/patios`, `/#/projects`, `/#/reviews`, `/#/contact`,
  `/#/privacy-policy` and `/#/cookie-policy` never return 404s when reloading.

If you deploy to a standard static host with clean URLs and want `/about` instead of `/#/about`, switch `HashRouter`
to `BrowserRouter` in `src/App.tsx` and configure your host to rewrite all routes to `/index.html`. Keep `public/sitemap.xml`
and the canonical URLs in `src/components/seo/SEO.tsx` aligned with whichever URL structure you use.

---

## 1. Central configuration (edit content WITHOUT touching components)

| What to edit | File |
|---|---|
| Business name, phone, email, location, hours, payment methods, social URLs, form endpoint, anti-spam limits | `src/config/business.ts` |
| Images (replaceable demo/real photos — hero, services, projects, before/after, team) | `src/config/images.ts` |
| Services (currently 8 cards covering all 9 Yell service keywords) | `src/config/services.ts` |
| Projects, gallery photos per project, before/after pair keys, filters | `src/config/projects.ts` |
| Reviews (real quotes with source links + placeholder slots) | `src/config/reviews.ts` |
| Service areas (Kingston confirmed + editable surrounding-town slots) | `src/config/serviceAreas.ts` |
| Homepage copy and About Us copy | `src/config/content.ts` |
| Page titles, meta descriptions, navigation labels, domain setting | `src/config/site.ts` |

**No public admin dashboard is included** — by design, to avoid fake or insecure editing tools. All values above are simple
TypeScript arrays/objects; redeploying after edits updates the whole site.

The colour palette is centralized in `src/index.css` under `@theme`: deep forest green, fresh moss, warm clay and gold
accent colours. Edit those tokens to change the site-wide look without rewriting individual components.

---

## 2. Logo branding

The original logo (black background, white crown/rules/KINGSMAN/LANDSCAPING) is preserved and was also verified online on a
local football sponsor listing matching the supplied artwork.

Generated files live in `src/assets/brand/` and are imported by `src/components/brand/Logo.tsx` so they are embedded directly into `dist/index.html`:

- `logo-charcoal.png` — transparent background, charcoal artwork (`#242824`) for the light header and light footer.
- `logo-white.png` — transparent background, white artwork for suitable dark/botanical-green backgrounds.
- `logo-original.jpg` — the untouched original square black-background logo (used for the small brand lockup showcase).
- `logo-square-charcoal.png`, `logo-square-white.png` — full 1:1 transparent square versions if ever needed.

Proportions are never stretched: `Logo` fixes height and lets width follow the exact artwork aspect ratio (`618:260` for the
trimmed lockup, `1:1` for the square original). White sidebars that surrounded the downloaded sponsor bitmap were removed.

---

## 3. Adding real photographs (no redesign)

The site includes **20 original AI-generated demo photographs** in `src/assets/photos/demo/`. They make the layout easy to
showcase, but are not photographs of completed Kingsman Landscaping work. Overwrite those files with your own photos, or
change the imports/slot values in `src/config/images.ts`; no component changes are needed.

All photo slots are registered in `src/config/images.ts`. While `src: ''` is empty, `<SiteImage>` renders:
- a fixed aspect-ratio frame (no layout shift),
- soft neutral ivory background and bespoke botanical line illustration for that subject,
- a small image icon, a `Image placeholder` pill and a clear bracket label (e.g. `[ADD HERO IMAGE]`), with the full required
  spec label on the hero (`HERO IMAGE – ADD LANDSCAPING PROJECT PHOTO`).

To publish a photo, set `src` (plus `webp`, `avif`, `srcSet`, `webpSrcSet` where available) and meaningful `alt` on the entry in
`src/config/images.ts`. `<SiteImage>` then renders `<picture>` with AVIF/WebP `<source>` tags, `object-cover` in the exact same
aspect box, lazy loading (`loading="lazy"` — hero uses `loading="eager"` and `fetchPriority="high"`).

**Single-file hosting note:** `dist/index.html` is self-contained. If your host serves *only* `dist/index.html` and does not
serve `/images/...` files from `public/`, import photos from `src/assets/photos/...` in `src/config/images.ts`
(`import p from '../assets/photos/hero.jpg'; src: p`). On a normal full static host, `public/images/...` paths work too.
See `public/images/README.txt` for recommended pixel dimensions and export ratios.

---

## 4. Verified facts vs. items to confirm before publication

Sources used:
- Bark: https://www.bark.com/en/gb/company/kingsman-landscaping/MDYw9/ (plus public Bark category pages where the profile and reviews were indexed, listed in `src/config/business.ts`)
- Yell: https://www.yell.com/biz/kingsman-landscaping-sutton-9995839/ (and Yell marketplace pages showing Kingsman's phone number)
- Logo bitmap cross-check: Kingsman Landscaping sponsor logo (`https://images.leaguerepublic.com/data/sponsor/105947375.png`), matching the supplied image.

### Verified and used
- **Services on Yell:** Artificial Grass, Decking, Patio Design, Patios, Paving and Driveways, Turfing Services, Hard Landscaping, Block Paving, Garden Walling (shown as 8 services grouping Patios + Patio Design).
- **Yell "Why Choose Us":** Made to Measure, First Class Service, Well Established.
- **Yell hours:** Mon 07:00–21:30, Tue 06:30–22:00, Wed 06:30–21:30, Thu 06:30–21:30, Fri 06:00–21:00, Sat 06:30–21:00, Sun 06:30–21:30.
- **Yell payment methods:** BACS, Cash, Cheque.
- **Telephone:** 07800 731347 (`+447800731347` for `tel:` links) — shown on Kingsman Landscaping's Yell search cards.
- **Motto:** “Building dreams together” (both Yell and Bark).
- **Bark ethos:** "hardworking, reliable, professional, efficient team", "Customer satisfaction is key", free quote with no obligation, full landscaping / garden designs.
- **Business location:** Kingston, Surrey — supplied in your brief (note: Yell's breadcrumb is under Sutton, Surrey — confirm preferred wording).
- **Yell reviews:** 0 ratings (“There are no reviews for this business, be the first to write a review!”).

### Deliberately left out or left as placeholders (confirm with owner)
1. **Years of experience:** Yell says 14 years; Bark's indexed description says 20 years (and third-party directories say 14 or 15).
   A specific number is NOT published anywhere until the owner confirms one.
2. **Email address:** not shown on the public Bark/Yell listing excerpts — shown as editable placeholder `[ADD EMAIL ADDRESS]`.
   Setting `business.email` in `src/config/business.ts` turns it into a clickable `mailto:` link in Header/Footer/Contact/Legal.
3. **Social links:** Facebook/Instagram URLs are not verified — footer shows neat `[ADD URL]` placeholders until `business.social.links` is filled.
4. **Qualifications, insurance, accreditations, awards, guarantees:** none published — none verified on the supplied listings.
5. **Reviews & ratings:** Four review texts (GALE, Georgina Robinson, Joseph, Alice Seabrook) were retrieved verbatim on Bark pages
   directly beneath Kingsman Landscaping's own listing block (GALE's explicitly names Kingsman). However, the live Bark profile page
   returned an AWS WAF bot challenge on direct fetch, so **star ratings and review dates are omitted**, and there is a full note on
   `/#/reviews` asking you to confirm them on the live Bark profile before launch. Yell is accurately shown as having 0 ratings.
   Future review slots use the clearly marked placeholders (`Customer review will appear here.`, `Customer name placeholder`, `Review text placeholder`, `Review source placeholder`).
6. **Projects:** All 6 project cards are badged `Demo project`; their gallery photography is AI-generated demo imagery, not
   completed-project evidence. Projects 01–05 include demo before/after pairs; project 06 remains an empty comparison slot
   until you add a matched pair. Filters show only
   `All Projects, Gardens, Patios, Driveways, Other` because `fencing.confirmed` is `false` in `src/config/projects.ts`
   (fencing is not in the Yell services list). Set `confirmed: true` and add a fencing service only once confirmed.
7. **Domain & XML sitemap / robots.txt:** `siteConfig.siteUrl` is set to `https://kingsmanlandscaping.co.uk`, and the sitemap and robots file use the same confirmed domain. The existing HashRouter setup is retained; if you later switch to clean BrowserRouter URLs, configure host rewrites and align the sitemap/canonical paths.

## Vercel deployment

The Vercel project uses framework `vite`, install command `npm install`, build command `npm run build` and output directory `dist`.
The npm scripts invoke Vite through Node explicitly because this repository includes `node_modules` in Git and its `.bin` files may not retain execute permissions.

---

## 5. Contact form & quotation delivery (IMPORTANT — honest system, not fake)

By default `business.enquiry.endpoint` (`import.meta.env.VITE_ENQUIRY_ENDPOINT || ''`) is **empty**.
When empty:
- All required-field, email, phone, UK postcode, date and consent validations run in the browser with accessible error summaries.
- Photo uploads validate count (max 5), type (JPG/PNG/WebP/AVIF) and size (max 8 MB each) and show live thumbnail previews.
- Spam protection includes a hidden **honeypot** field, a **minimum completion-time check** (4s), and a **browser rate limiter**
  (3 attempts per 10 minutes, stored under `kingsman_enquiry_rate_v1`).
- Submitting a valid form shows a clearly labelled **“Form validated — not sent yet”** panel (never a fake "sent" message!) with:
  - Click-to-call `07800 731347`
  - Direct links to Kingsman's real Bark and Yell pages
  - Working **Copy enquiry text** and **Download (.txt)** buttons for the user's written enquiry.

### Connecting a real backend or email service
You will need a delivery backend — options include:
- Your own server/API route (`POST` accepting `multipart/form-data` and sending via SMTP/SendGrid/Resend etc.), **or**
- A form delivery service such as Formspree (offers a free tier — check current pricing and limits yourself; nothing paid has been added here).

In a `.env` file at project root:
```
VITE_ENQUIRY_ENDPOINT=https://your-real-endpoint-url
```
Once set:
- The form sends a real `multipart/form-data` `fetch` POST (`full_name`, `email`, `phone`, `postcode`, `service_required`,
  `project_description`, `preferred_contact_method`, `estimated_budget`, `preferred_start_date`, `consent`, `company_website` honeypot and `photos` files).
- It shows a real success message **only** when the server returns `2xx`, and shows an honest error message if delivery fails.

**Also enable SERVER-SIDE protections before going live:**
1. Server-side field validation & file size/MIME checking (never rely solely on browser validation).
2. Server-side rate limiting by IP and/or CAPTCHA (e.g. Cloudflare Turnstile free tier) on your endpoint. The built-in
   browser rate limit and honeypot are helpful first layers, but can be bypassed by a determined script.
3. HTTPS on your production domain.

---

## 6. SEO, accessibility & legal

- Per-page `<title>`, meta description, canonical link, Open Graph and Twitter card tags via `src/components/seo/SEO.tsx`, plus
  `LocalBusiness` JSON-LD containing only verified/sourced fields — **no aggregateRating or review schema**.
- `public/sitemap.xml` and `public/robots.txt` are included (replace placeholder domain before launch).
- Semantic H1–H3 structure, skip-to-content link, keyboard-accessible lightbox, comparison sliders (native range inputs) and
  dropdowns/radios/checkboxes with labels and `aria-describedby` error links.
- All motion (hero motes, swaying botanical sprigs, headline draw-on, word-by-word blur reveal, project curtain sequence and hover zooms)
  respects `prefers-reduced-motion: reduce` and falls back to calm static layouts.
- `/#/privacy-policy` and `/#/cookie-policy` pages are included and clearly marked as templates to review before launch, along with a
  working cookie consent banner (stored in localStorage) and a footer `Cookie Settings` button to reopen it.
