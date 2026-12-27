import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/site';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(siteConfig.storageKeys.cookieConsent);
      if (!saved) {
        const t = window.setTimeout(() => setVisible(true), 600);
        return () => window.clearTimeout(t);
      }
    } catch {
      // Storage blocked — do not nag repeatedly
    }
  }, []);

  useEffect(() => {
    const onOpen = () => setVisible(true);
    window.addEventListener('kingsman:open-cookie-settings', onOpen);
    return () => window.removeEventListener('kingsman:open-cookie-settings', onOpen);
  }, []);

  const saveChoice = (choice: 'all' | 'essential') => {
    try {
      window.localStorage.setItem(
        siteConfig.storageKeys.cookieConsent,
        JSON.stringify({ choice, savedAt: new Date().toISOString() }),
      );
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      className="fixed bottom-4 left-4 right-4 z-[110] max-w-md rounded-sm border border-line bg-paper p-5 shadow-[0_20px_50px_-24px_rgba(36,40,36,0.35)] sm:right-auto"
      role="region"
      aria-label="Cookie preferences"
    >
      <h2 className="font-serif text-2xl text-ink">Your cookie preferences</h2>
      <p className="mt-2 text-xs leading-relaxed text-[#4E554E]">
        This website uses no advertising or analytics cookies by default. We use essential browser storage to remember
        this choice and to protect the quote form from spam. See our{' '}
        <Link to="/cookie-policy" onClick={() => setVisible(false)} className="font-medium text-botanical underline">
          Cookie Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => saveChoice('all')}
          className="min-h-[42px] flex-1 rounded-sm bg-botanical px-4 text-xs font-medium text-[#FAFAF7] transition-colors hover:bg-[#2D473A] cursor-pointer"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => saveChoice('essential')}
          className="min-h-[42px] flex-1 rounded-sm border border-line bg-white px-4 text-xs font-medium text-ink transition-colors hover:border-botanical cursor-pointer"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}
