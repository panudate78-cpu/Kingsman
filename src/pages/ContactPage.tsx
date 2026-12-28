import { MapPin, Phone, Mail, Clock, CreditCard, ExternalLink } from 'lucide-react';
import { pageMeta } from '../config/site';
import { business, listingUrls } from '../config/business';
import { SEO } from '../components/seo/SEO';
import { PageHero } from '../components/layout/PageHero';
import { QuoteForm } from '../components/forms/QuoteForm';
import { ServiceAreasSection } from '../components/sections/ServiceAreasSection';
import { Eyebrow } from '../components/ui/Primitives';

export function ContactPage() {
  return (
    <>
      <SEO title={pageMeta.contact.title} description={pageMeta.contact.description} path={pageMeta.contact.path} />
      <PageHero
        eyebrow="Get In Touch · Kingston, Surrey"
        title="Let's Transform Your Outdoor Space"
        intro="Have a landscaping project in mind? Get in touch with Kingsman Landscaping to discuss your ideas and request a quotation."
        breadcrumb="Contact Us"
      />

      <section className="bg-paper py-16 sm:py-24" aria-label="Contact details and quotation form">
        <div className="container-site grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <aside className="space-y-6 lg:col-span-4">
            <div>
              <Eyebrow>Contact Information</Eyebrow>
              <h2 className="mt-3 font-serif text-3xl text-ink">Speak to the team</h2>
            </div>

            <div className="rounded-sm border border-line bg-white p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-botanical">
                  <Phone className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5B625B]">Telephone</p>
                  <a href={business.phoneHref} className="mt-1 block font-serif text-3xl text-ink hover:text-botanical">
                    {business.phone}
                  </a>
                </div>
              </div>
            </div>

            {business.email && (
              <div className="rounded-sm border border-line bg-white p-6">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-botanical">
                    <Mail className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5B625B]">Email</p>
                    <a href={`mailto:${business.email}`} className="mt-1 break-all text-base font-medium text-botanical hover:underline">
                      {business.email}
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-sm border border-line bg-white p-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ivory text-botanical">
                  <MapPin className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5B625B]">Business Location</p>
                  <p className="mt-1 font-serif text-2xl text-ink">{business.location}</p>
                  <p className="mt-1 text-xs text-[#5B625B]">Surrey, United Kingdom</p>
                </div>
              </div>
            </div>

            <div className="rounded-sm border border-line bg-white p-6">
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-botanical" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="text-sm font-semibold text-ink">Opening Hours</h3>
              </div>
              <dl className="mt-4 space-y-2 text-sm">
                {business.openingHours.map((h) => (
                  <div key={h.day} className="flex items-center justify-between border-b border-line/60 pb-2 last:border-b-0 last:pb-0">
                    <dt className="text-[#3F473F]">{h.day}</dt>
                    <dd className="font-medium text-ink">{h.label}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 border-t border-line pt-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-ink">
                  <CreditCard className="h-4 w-4 text-botanical" strokeWidth={1.5} />
                  Payment methods
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {business.paymentMethods.map((pm) => (
                    <span key={pm} className="rounded-sm border border-line bg-ivory px-2.5 py-1 text-xs text-ink">
                      {pm}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={listingUrls.barkProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between rounded-sm border border-line bg-white px-4 text-sm font-medium text-ink transition-colors hover:border-botanical hover:text-botanical"
              >
                Contact via Bark
                <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              </a>
              <a
                href={listingUrls.yellProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between rounded-sm border border-line bg-white px-4 text-sm font-medium text-ink transition-colors hover:border-botanical hover:text-botanical"
              >
                Contact via Yell
                <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              </a>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <QuoteForm />
          </div>
        </div>
      </section>

      <ServiceAreasSection withBackground={true} />
    </>
  );
}
