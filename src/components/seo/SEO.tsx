import { useEffect } from 'react';
import { business, listingUrls } from '../../config/business';
import { serviceAreas } from '../../config/serviceAreas';
import { services } from '../../config/services';
import { pageMeta, siteConfig } from '../../config/site';

interface SEOProps {
  title: string;
  description: string;
  path: string;
  robots?: string;
}

type JsonLd = Record<string, unknown>;

const dayMap: Record<string, string> = {
  Monday: 'https://schema.org/Monday',
  Tuesday: 'https://schema.org/Tuesday',
  Wednesday: 'https://schema.org/Wednesday',
  Thursday: 'https://schema.org/Thursday',
  Friday: 'https://schema.org/Friday',
  Saturday: 'https://schema.org/Saturday',
  Sunday: 'https://schema.org/Sunday',
};

const pageLabels: Record<string, string> = {
  about: 'About',
  services: 'Services',
  projects: 'Projects',
  reviews: 'Reviews',
  contact: 'Contact',
  'privacy-policy': 'Privacy Policy',
  'cookie-policy': 'Cookie Policy',
};

function normalizePath(path: string) {
  const pathname = path.split(/[?#]/)[0] || '/';
  const withLeadingSlash = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return withLeadingSlash.length > 1 ? withLeadingSlash.replace(/\/+$/, '') : '/';
}

function getOrigin() {
  const configuredOrigin = siteConfig.siteUrl || (typeof window !== 'undefined' ? window.location.origin : '');
  return configuredOrigin.replace(/\/+$/, '');
}

function absoluteUrl(path: string, origin: string) {
  return `${origin}${normalizePath(path)}`;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let link = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement('link');
    link.rel = rel;
    document.head.appendChild(link);
  }
  link.href = href;
}

function upsertJsonLd(id: string, value: unknown) {
  let script = document.head.querySelector<HTMLScriptElement>(`#${id}`);
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(value);
}

function getBreadcrumbItems(path: string, origin: string) {
  const segments = path.split('/').filter(Boolean);
  if (segments.length === 0) return [];

  const items = [{ name: 'Home', url: absoluteUrl('/', origin) }];
  let currentPath = '';

  segments.forEach((segment, index) => {
    currentPath += `/${segment}`;
    if (index === 0) {
      const label = pageLabels[segment];
      if (label) items.push({ name: label, url: absoluteUrl(currentPath, origin) });
      return;
    }

    if (segments[0] === 'services') {
      const service = services.find((item) => item.slug === segment);
      if (service) items.push({ name: service.title, url: absoluteUrl(currentPath, origin) });
    }
  });

  return items;
}

/**
 * Adds route-specific search metadata and structured data.
 * Canonical URLs always use the configured production domain, including on previews.
 */
export function SEO({ title, description, path, robots = 'index, follow' }: SEOProps) {
  useEffect(() => {
    const origin = getOrigin();
    const cleanPath = normalizePath(path);
    const canonical = absoluteUrl(cleanPath, origin);
    const imageUrl = absoluteUrl(siteConfig.defaultOgImagePath, origin);
    const imageAlt = 'Kingsman Landscaping landscaping and garden design in Kingston, Surrey';

    document.title = title;
    document.documentElement.lang = siteConfig.locale.replace('_', '-');
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertMeta('name', 'author', siteConfig.name);

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:site_name', siteConfig.name);
    upsertMeta('property', 'og:locale', siteConfig.locale);
    upsertMeta('property', 'og:image', imageUrl);
    upsertMeta('property', 'og:image:secure_url', imageUrl);
    upsertMeta('property', 'og:image:type', 'image/jpeg');
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:image:alt', imageAlt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', imageUrl);
    upsertMeta('name', 'twitter:image:alt', imageAlt);
    upsertLink('canonical', canonical);

    const businessId = `${origin}/#business`;
    const areaServed = serviceAreas.map((area) => ({ '@type': 'Place', name: area.name }));
    const localBusiness: JsonLd = {
      '@type': 'LocalBusiness',
      '@id': businessId,
      name: business.name,
      url: absoluteUrl('/', origin),
      slogan: business.motto,
      description: pageMeta.home.description,
      image: imageUrl,
      logo: absoluteUrl('/favicon.svg', origin),
      telephone: business.phoneHref.replace(/^tel:/, ''),
      address: {
        '@type': 'PostalAddress',
        addressLocality: business.location.split(',')[0]?.trim() || business.location,
        addressRegion: business.county,
        addressCountry: siteConfig.country,
      },
      areaServed,
      sameAs: [listingUrls.barkProfile, listingUrls.yellProfile],
      knowsAbout: services.map((service) => service.title),
      openingHoursSpecification: business.openingHours.map((hours) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: dayMap[hours.day],
        opens: hours.opens,
        closes: hours.closes,
      })),
    };
    if (business.email) localBusiness.email = business.email;
    if (business.paymentMethods.length > 0) {
      localBusiness.paymentAccepted = business.paymentMethods.join(', ');
    }

    const website: JsonLd = {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      url: absoluteUrl('/', origin),
      name: siteConfig.name,
      publisher: { '@id': businessId },
      inLanguage: siteConfig.locale.replace('_', '-'),
    };
    const graph: JsonLd[] = [localBusiness, website];

    const service = services.find((item) => cleanPath === `/services/${item.slug}`);
    if (service) {
      graph.push({
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: service.title,
        serviceType: service.title,
        description: service.shortDescription,
        url: canonical,
        provider: { '@id': businessId },
        areaServed,
      });
    }

    if (!robots.includes('noindex')) {
      const breadcrumbs = getBreadcrumbItems(cleanPath, origin);
      if (breadcrumbs.length > 1) {
        graph.push({
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url,
          })),
        });
      }
    }

    upsertJsonLd('kingsman-localbusiness-jsonld', {
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, path, robots]);

  return null;
}
