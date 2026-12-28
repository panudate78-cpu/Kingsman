import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { pageMeta } from '../config/site';
import { business } from '../config/business';
import { siteConfig } from '../config/site';
import { SEO } from '../components/seo/SEO';
import { PageHero } from '../components/layout/PageHero';

function LegalShell({ children }: { children: ReactNode }) {
  return (
    <div className="bg-paper py-16 sm:py-20">
      <div className="container-site max-w-4xl space-y-8">{children}</div>
    </div>
  );
}

const proseH2 = 'font-serif text-3xl text-ink pt-4';
const proseP = 'text-base leading-relaxed text-[#3F473F]';

export function PrivacyPolicyPage() {
  return (
    <>
      <SEO title={pageMeta.privacy.title} description={pageMeta.privacy.description} path={pageMeta.privacy.path} />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        intro="How Kingsman Landscaping handles personal information when you contact us about landscaping work."
        breadcrumb="Privacy Policy"
      />
      <LegalShell>
        <section className="space-y-3">
          <h2 className={proseH2}>1. Who we are</h2>
          <p className={proseP}>
            This website is operated for <strong>{business.name}</strong>, a landscaping business with business location{' '}
            {business.location} (United Kingdom).
          </p>
          <p className={proseP}>
            To ask a question about how your personal data is used, call us on{' '}
            <a href={business.phoneHref} className="font-medium text-botanical hover:underline">{business.phone}</a> or use the
            details below:
          </p>
          {business.email && (
            <p className={proseP}>
              Email:{' '}
              <a href={`mailto:${business.email}`} className="font-medium text-botanical hover:underline">{business.email}</a>
            </p>
          )}
        </section>

        <section className="space-y-3">
          <h2 className={proseH2}>2. Information we collect</h2>
          <p className={proseP}>When you use our quotation form or contact us directly, we may collect:</p>
          <ul className="list-disc space-y-1.5 pl-5 text-base text-[#3F473F]">
            <li>Your name, email address and telephone number;</li>
            <li>Your postcode so we can understand where the work is located;</li>
            <li>Your chosen service, project description, preferred contact method, estimated budget and preferred start date;</li>
            <li>Optional photographs of your existing garden or outdoor space that you choose to send us; and</li>
            <li>Any other information you include in correspondence with us.</li>
          </ul>
          <p className={proseP}>
            Please do not include sensitive personal information in your messages or photographs of your property.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className={proseH2}>3. How your enquiry is processed on this site</h2>
          <p className={proseP}>
            When you submit an enquiry, the information you provide is used to respond to your request and prepare a quotation.
            We do not use it for unrelated marketing purposes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className={proseH2}>4. Why we use your information (lawful bases)</h2>
          <p className={proseP}>
            Under UK data protection law (UK GDPR and the Data Protection Act 2018), we rely on the following bases:
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-base text-[#3F473F]">
            <li>
              <strong>Steps at your request before entering a contract / performance of a contract:</strong> to prepare a
              quotation, discuss your project and arrange visits or work you ask us to carry out.
            </li>
            <li>
              <strong>Consent:</strong> where you tick the consent box on the enquiry form to allow us to use the details you provide to reply.
            </li>
            <li>
              <strong>Legitimate interests:</strong> to keep basic records of correspondence and to protect our website from spam and abuse.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className={proseH2}>5. How long we keep your information</h2>
          <p className={proseP}>
            We keep enquiry details only for as long as reasonably needed to respond to your enquiry, prepare and manage your
            project and keep appropriate business records.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className={proseH2}>6. Who we share your information with</h2>
          <p className={proseP}>
            We do not sell your personal information. Details may be processed by trusted service providers who help deliver
            website hosting or enquiry delivery, or where we are legally required to share information by law.
          </p>
          <p className={proseP}>
            If you choose to contact us through external platforms such as Bark or Yell, your details will also be handled under
            those platforms’ own privacy policies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className={proseH2}>7. Cookies and browser storage</h2>
          <p className={proseP}>
            This site does not use advertising cookies by default. It stores small preference/security values in your browser’s
            local storage. <PolicyCookieLink />
          </p>
        </section>

        <section className="space-y-3">
          <h2 className={proseH2}>8. Your rights</h2>
          <p className={proseP}>
            You have rights in relation to your personal data, including the right to request access to it, ask for inaccurate
            details to be corrected, ask for it to be erased, object to or restrict certain uses, and withdraw consent at any time.
            To exercise these rights, contact us using the details at the top of this page.
          </p>
          <p className={proseP}>
            You also have the right to complain to the UK Information Commissioner’s Office (ICO) at{' '}
            <a href="https://ico.org.uk/" target="_blank" rel="noopener noreferrer" className="font-medium text-botanical hover:underline">
              ico.org.uk
            </a>
            .
          </p>
        </section>
      </LegalShell>
    </>
  );
}

function PolicyCookieLink() {
  return (
    <span>
      Read our <Link to="/cookie-policy" className="font-medium text-botanical hover:underline">Cookie Policy</Link> for a full
      list of browser storage items used by this website.
    </span>
  );
}

export function CookiePolicyPage() {
  const openSettings = () => window.dispatchEvent(new CustomEvent('kingsman:open-cookie-settings'));

  return (
    <>
      <SEO title={pageMeta.cookies.title} description={pageMeta.cookies.description} path={pageMeta.cookies.path} />
      <PageHero
        eyebrow="Legal"
        title="Cookie Policy"
        intro="Details of cookies and local browser storage used by the Kingsman Landscaping website."
        breadcrumb="Cookie Policy"
      />
      <LegalShell>
        <section className="space-y-3">
          <h2 className={proseH2}>1. Our approach to cookies</h2>
          <p className={proseP}>
            By default, this website sets <strong>no advertising or analytics cookies</strong>. It uses a small number of browser
            local storage entries to remember your cookie preference and to protect the quotation form from automated spam.
          </p>
          <p className={proseP}>
            You can change or review your stored preference at any time using the button below or clearing this site’s data in
            your browser settings.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={openSettings}
              className="min-h-[46px] rounded-sm bg-botanical px-5 text-sm font-medium text-[#FAFAF7] hover:bg-[#2D473A] cursor-pointer"
            >
              Open Cookie Settings
            </button>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className={proseH2}>2. Local storage used by this website</h2>
          <div className="overflow-x-auto rounded-sm border border-line bg-white">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-ivory text-xs uppercase tracking-wider text-botanical">
                <tr>
                  <th className="px-4 py-3 font-semibold">Storage key</th>
                  <th className="px-4 py-3 font-semibold">Purpose</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-[#3F473F]">
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-ink">{siteConfig.storageKeys.cookieConsent}</td>
                  <td className="px-4 py-3">Remembers whether you chose “Accept All” or “Essential Only” so the banner does not reappear on every page.</td>
                  <td className="px-4 py-3">Strictly necessary preference</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-mono text-xs text-ink">{siteConfig.storageKeys.rateLimit}</td>
                  <td className="px-4 py-3">Stores recent form submission timestamps in your browser to limit repeated submissions in a short period.</td>
                  <td className="px-4 py-3">Security / spam prevention</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className={proseH2}>3. Fonts loaded from Google Fonts</h2>
          <p className={proseP}>
            To display our serif headings and clean sans-serif body type, your browser may request font files from Google Fonts
            (fonts.googleapis.com and fonts.gstatic.com). These requests do not place tracking cookies from this website, but
            Google receives standard technical connection data such as your IP address. If you prefer not to make external font
            requests, fonts can be self-hosted locally when the site is deployed.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className={proseH2}>4. Managing storage in your browser</h2>
          <p className={proseP}>
            Most browsers allow you to block or clear cookies and local site data through Settings → Privacy and security → Site
            settings. Clearing local storage for this site will simply reset your cookie banner choice and form rate-limit counter.
          </p>
        </section>
      </LegalShell>
    </>
  );
}
