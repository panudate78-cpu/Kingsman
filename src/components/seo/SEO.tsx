import { useEffect } from 'react';
import { siteConfig } from '../../config/site';
import { business, listingUrls } from '../../config/business';
import { services } from '../../config/services';

interface SEOProps {
  title: string;
  description: string;
  path: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Per-page SEO metadata (titles, descriptions, canonical, Open Graph, Twitter card)
 * plus verified LocalBusiness structured data — NO ratings or review schema added.
 */
export function SEO({ title, description, path }: SEOProps) {
  useEffect(() => {
    const origin = siteConfig.siteUrl || (typeof window !== 'undefined' ? window.location.origin : '');
    const cleanCanonical = `${origin.replace(/\/$/, '')}${path === '/' ? '/' : path}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', 'index, follow');

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:url', cleanCanonical);
    upsertMeta('property', 'og:site_name', siteConfig.name);
    upsertMeta('property', 'og:locale', siteConfig.locale);
    upsertMeta('property', 'og:image', `${origin}${siteConfig.defaultOgImagePath}`);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', `${origin}${siteConfig.defaultOgImagePath}`);

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = cleanCanonical;

    const dayMap: Record<string, string> = {
      Monday: 'https://schema.org/Monday',
      Tuesday: 'https://schema.org/Tuesday',
      Wednesday: 'https://schema.org/Wednesday',
      Thursday: 'https://schema.org/Thursday',
      Friday: 'https://schema.org/Friday',
      Saturday: 'https://schema.org/Saturday',
      Sunday: 'https://schema.org/Sunday',
    };

    const schema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: business.name,
      slogan: business.motto,
      description,
      telephone: '+447800731347',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Kingston',
        addressRegion: 'Surrey',
        addressCountry: 'GB',
      },
      areaServed: {
        '@type': 'Place',
        name: 'Kingston, Surrey',
      },
      sameAs: [listingUrls.barkProfile, listingUrls.yellProfile],
      knowsAbout: services.map((s) => s.title),
      openingHoursSpecification: business.openingHours.map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: dayMap[h.day],
        opens: h.opens,
        closes: h.closes,
      })),
    };
    if (origin) schema.url = cleanCanonical;
    if (business.email) schema.email = business.email;

    let script = document.head.querySelector<HTMLScriptElement>('#kingsman-localbusiness-jsonld');
    if (!script) {
      script = document.createElement('script');
      script.id = 'kingsman-localbusiness-jsonld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);
  }, [title, description, path]);

  return null;
}
