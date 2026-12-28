import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { mainNav } from '../../config/site';
import { business } from '../../config/business';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[80] bg-paper/96 backdrop-blur-md transition-shadow duration-300 lg:sticky lg:inset-x-auto ${
        scrolled ? 'shadow-[0_8px_28px_-24px_rgba(36,40,36,0.35)]' : ''
      }`}
    >
      <div className="container-site">
        <div className="flex h-20 items-center justify-between gap-4 sm:h-24 lg:h-[92px]">
          <div className="flex shrink-0 flex-col items-start">
            <Link
              to="/"
              aria-label="Kingsman Landscaping — Home"
              className="flex items-center rounded-sm py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-botanical"
            >
              <video
                src="/Header-logo.mp4"
                className="block h-[56px] w-[131px] shrink-0 object-contain sm:h-[68px] sm:w-[159px]"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                role="img"
                aria-label="Kingsman Landscaping"
              />
            </Link>
            {location.pathname === '/' && (
              <p className="mt-1 text-[10px] font-medium tracking-[0.08em] text-botanical">{business.motto}</p>
            )}
          </div>

          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-8">
              {mainNav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `relative inline-flex min-h-[44px] items-center px-1 text-[14px] font-medium tracking-[0.01em] transition-colors ${
                        isActive ? 'text-botanical' : 'text-ink hover:text-botanical'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        <span
                          className={`absolute bottom-2 left-1/2 h-[2px] -translate-x-1/2 bg-botanical transition-all duration-300 ${
                            isActive ? 'w-5 opacity-100' : 'w-0 opacity-0'
                          }`}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden min-h-[46px] items-center justify-center rounded-sm bg-botanical px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-forest sm:inline-flex"
            >
              Get a Free Quote
            </Link>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-line bg-white text-ink transition-colors hover:border-botanical lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.6} /> : <Menu className="h-5 w-5" strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-line bg-paper shadow-[0_24px_40px_-20px_rgba(36,40,36,0.2)] sm:max-h-[calc(100dvh-6rem)] lg:hidden"
          role="region"
          aria-label="Mobile navigation"
        >
          <div className="container-site flex flex-col py-6">
            <nav aria-label="Mobile primary links">
              <ul className="divide-y divide-line border-y border-line">
                {mainNav.map((item, i) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-4 text-3xl font-serif transition-colors ${
                          isActive ? 'text-botanical' : 'text-ink'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <span className="font-sans text-xs font-medium tracking-[0.2em] text-sage">
                        0{i + 1}
                      </span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-8 space-y-3 pb-6">
              <Link
                to="/contact"
                className="flex min-h-[52px] w-full items-center justify-center rounded-sm bg-botanical px-6 text-base font-medium text-paper"
              >
                Get a Free Quote
              </Link>
              <a
                href={business.phoneHref}
                className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm border border-line bg-white px-6 text-sm font-medium text-ink"
              >
                <Phone className="h-4 w-4 text-botanical" strokeWidth={1.6} />
                Call {business.phone}
              </a>
              <p className="pt-1 text-center text-xs text-[#5B625B]">
                {business.location} · Free quote with no obligation{' '}
                <ArrowUpRight className="inline h-3 w-3" />
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
