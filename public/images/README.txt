KINGSMAN LANDSCAPING — PROJECT PHOTOGRAPHY GUIDE
================================================

No stock photographs are used on this website. Every photo slot is an intentionally
labelled placeholder managed from ONE file: src/config/images.ts

HOW TO ADD A PHOTO (no redesign needed)
---------------------------------------
1. Export your photograph in matching orientations/aspect ratios:
   - Hero image:          4:3 (recommended 1600x1200)
   - Service cards:       4:3 (recommended 960x720)
   - Project gallery:     4:3 (recommended 1200x900)
   - Before / After pairs: 16:10 (recommended 1600x1000, taken from the same viewpoint)
   - Team photograph:     4:5 portrait (recommended 960x1200)
2. Optimise each image as WebP and AVIF (and keep a JPG fallback). Example with Sharp or Squoosh:
   - hero-garden.webp (1600w), hero-garden-800.webp (800w)
   - hero-garden.avif (1600w), hero-garden-800.avif (800w)
3. Standard (multi-file hosting) deployment:
   Put files in public/images/... e.g. public/images/projects/patio-01.webp
   Then open src/config/images.ts and set on the matching entry:
     src: "/images/projects/patio-01.jpg",
     webp: "/images/projects/patio-01.webp",
     avif: "/images/projects/patio-01.avif",
     srcSet: "/images/projects/patio-01-800.jpg 800w, /images/projects/patio-01.jpg 1600w",
     webpSrcSet: "/images/projects/patio-01-800.webp 800w, /images/projects/patio-01.webp 1600w",
     alt: "Describe what is actually visible in the finished photograph"
   Images load lazily with width/height preserved via aspect-ratio boxes (no layout shift).
   (Exception: hero image uses loading="eager" and fetchPriority="high".)

   Single-file build note: vite.config.ts uses vite-plugin-singlefile and inlines assets imported
   from src/. If you serve ONLY dist/index.html as a standalone file, import photos in
   src/config/images.ts (e.g. `import heroPhoto from '../assets/photos/hero.jpg'`) and assign `src: heroPhoto`.

4. Project categories & galleries are in src/config/projects.ts.
   Review entries are in src/config/reviews.ts (never add unverified reviews or star ratings).
   Business details are in src/config/business.ts and page copy in src/config/content.ts.
