import { Link } from 'react-router-dom';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { Logo } from '../brand/Logo';
import { business, listingUrls } from '../../config/business';
import { services } from '../../config/services';
import { serviceAreasContent } from '../../config/serviceAreas';
import { mainNav } from '../../config/site';

export function Footer() {
  const year = new Date().getFullYear();

  const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent('kingsman:open-cookie-settings'));
  };

  return (
    <footer className="border-t-4 border-clay bg-ivory text-ink" aria-label="Site footer">
      <div className="container-site py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to="/" aria-label="Kingsman Landscaping home" className="inline-block">
              <Logo variant="charcoal" height={68} />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#4E554E]">
              Professional landscaping and hard landscaping in Kingston, Surrey — including patios, paving and driveways,
              block paving, garden walling, decking, turfing and artificial grass. Free, no-obligation quotes.
            </p>
            <p className="mt-5 font-serif text-2xl italic text-botanical">“{business.motto}”</p>

            {/* Profile links */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={listingUrls.barkProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-white px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-botanical hover:text-botanical"
              >
                Bark profile
                <ExternalLink className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a
                href={listingUrls.yellProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-white px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-botanical hover:text-botanical"
              >
                Yell listing
                <ExternalLink className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-botanical">Quick Links</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {mainNav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[28px] items-center text-[#3D433D] transition-colors hover:text-botanical"
                  >
                    {item.label === 'About' ? 'About Us' : item.label === 'Services' ? 'Our Services' : item.label === 'Projects' ? 'Our Projects' : item.label === 'Contact' ? 'Contact Us' : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-botanical">Services</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="inline-flex min-h-[28px] items-center text-[#3D433D] transition-colors hover:text-botanical"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[11px] leading-relaxed text-[#5B625B]">
              All listed services appear on Kingsman Landscaping’s Yell listing.
            </p>
          </div>

          {/* Contact & service areas */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-botanical">Contact Information</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-botanical" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#5B625B]">Business Location</span>
                  <span className="font-medium text-ink">{business.location}</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-botanical" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#5B625B]">Telephone</span>
                  <a href={business.phoneHref} className="font-medium text-ink hover:text-botanical hover:underline">
                    {business.phone}
                  </a>
                </div>
              </li>
              <li>
                <span className="block text-xs text-[#5B625B]">Email</span>
                {business.email ? (
                  <a href={`mailto:${business.email}`} className="font-medium text-ink hover:text-botanical hover:underline">
                    {business.email}
                  </a>
                ) : (
                  <span className="inline-block rounded-sm border border-dashed border-sage bg-paper px-2 py-1 text-xs font-medium tracking-[0.08em] text-[#4E554E]">
                    {business.emailPlaceholder}
                  </span>
                )}
              </li>
            </ul>

            <h2 className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-botanical">Service Areas</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3D433D]">{serviceAreasContent.footerSummary}</p>
          </div>
        </div>

        {/* Social media links row */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-line pt-7 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#5B625B]">
            <span className="font-medium uppercase tracking-[0.16em] text-botanical">Social Media</span>
            {business.social.links.map((s) =>
              s.url ? (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-sm border border-line bg-white px-2.5 py-1 font-medium text-ink hover:border-botanical"
                >
                  {s.label}
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
              ) : (
                <span
                  key={s.label}
                  className="rounded-sm border border-dashed border-sage px-2.5 py-1 text-[11px] text-[#5B625B]"
                  title={`Add ${s.label} profile URL in src/config/business.ts`}
                >
                  {s.shortLabel}: [ADD URL]
                </span>
              ),
            )}
          </div>
          <p className="text-xs text-[#5B625B]">Social profile links can be added in src/config/business.ts.</p>
        </div>
      </div>

      {/* Copyright & legal */}
      <div className="border-t border-line bg-paper/70">
        <div className="container-site flex flex-col items-start justify-between gap-3 py-5 text-xs text-[#5B625B] sm:flex-row sm:items-center">
          <p>© {year} {business.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-botanical hover:underline">
              Privacy Policy
            </Link>
            <Link to="/cookie-policy" className="hover:text-botanical hover:underline">
              Cookie Policy
            </Link>
            <button type="button" onClick={openCookieSettings} className="hover:text-botanical hover:underline cursor-pointer">
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
