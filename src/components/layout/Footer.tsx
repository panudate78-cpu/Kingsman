import { Link } from 'react-router-dom';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { Logo } from '../brand/Logo';
import { business } from '../../config/business';
import { services } from '../../config/services';
import { serviceAreasContent } from '../../config/serviceAreas';
import { mainNav } from '../../config/site';

export function Footer() {
  const year = new Date().getFullYear();
  const socialLinks = business.social.links.filter((link) => link.url);

  const openCookieSettings = () => {
    window.dispatchEvent(new CustomEvent('kingsman:open-cookie-settings'));
  };

  return (
    <footer className="border-t-4 border-clay bg-ivory text-ink" aria-label="Site footer">
      <div className="container-site py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to="/" aria-label="Kingsman Landscaping home" className="inline-block">
              <Logo variant="charcoal" height={68} />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#4E554E]">
              Professional landscaping and hard landscaping in Kingston, Surrey — including patios, paving and driveways,
              block paving, garden walling, decking, turfing and artificial grass. Free, no-obligation quotes.
            </p>
            <p className="mt-5 font-serif text-2xl italic text-botanical">“{business.motto}”</p>
          </div>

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

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-botanical">Services</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex min-h-[28px] items-center text-[#3D433D] transition-colors hover:text-botanical"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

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
              {business.email && (
                <li>
                  <span className="block text-xs text-[#5B625B]">Email</span>
                  <a href={`mailto:${business.email}`} className="font-medium text-ink hover:text-botanical hover:underline">
                    {business.email}
                  </a>
                </li>
              )}
            </ul>

            <h2 className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-botanical">Service Areas</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#3D433D]">{serviceAreasContent.footerSummary}</p>
          </div>
        </div>

        {socialLinks.length > 0 && (
          <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-line pt-7 text-xs">
            <span className="font-medium uppercase tracking-[0.16em] text-botanical">Social Media</span>
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-sm border border-line bg-white px-2.5 py-1 font-medium text-ink hover:border-botanical"
              >
                {link.label}
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-line bg-paper/70">
        <div className="container-site flex flex-col items-start justify-between gap-3 py-5 text-xs text-[#5B625B] sm:flex-row sm:items-center">
          <p>© {year} {business.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-botanical hover:underline">Privacy Policy</Link>
            <Link to="/cookie-policy" className="hover:text-botanical hover:underline">Cookie Policy</Link>
            <button type="button" onClick={openCookieSettings} className="hover:text-botanical hover:underline cursor-pointer">
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
