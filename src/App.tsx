import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { Language } from './types';
import { content } from './content';
import { PHONE_MOBILE, waLink } from './config';
import { Route, absoluteUrl, counterpart } from './lib/routes';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CalculatorPage } from './pages/CalculatorPage';
import { DeadlinesPage } from './pages/DeadlinesPage';
import { ForeignPage } from './pages/ForeignPage';

/**
 * One app for every page. Each route is pre-rendered to its own static HTML file at build time
 * (scripts/prerender.mjs); `initialRoute` comes from the page's address.
 */
export default function App({ initialRoute }: { initialRoute: Route }) {
  const [route, setRoute] = useState<Route>(initialRoute);
  const language = route.lang;
  const c = content[language];

  // Switching language moves to the same page in the other language (or its home page).
  const setLanguage = (lang: Language) => setRoute((r) => counterpart(r, lang));

  useEffect(() => {
    if (window.location.pathname !== route.path || window.location.search) {
      window.history.replaceState(null, '', route.path + window.location.hash);
    }
    document.documentElement.lang = language;
    document.title = route.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', route.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', absoluteUrl(route));
  }, [route, language]);

  return (
    <>
      <Header route={route} setLanguage={setLanguage} />
      <main>
        {route.key === 'home' && <HomePage language={language} />}
        {route.key === 'calculator' && <CalculatorPage route={route} />}
        {route.key === 'deadlines' && <DeadlinesPage route={route} />}
        {route.key === 'foreign' && <ForeignPage route={route} />}
      </main>
      <Footer language={language} />

      {/* Phones only: call or WhatsApp in one tap. The page reserves its height (index.css), so it never covers content. */}
      <nav
        aria-label={language === 'en' ? 'Quick contact' : 'Kontakt i shpejtë'}
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-rule bg-white px-4 pt-2 md:hidden"
        style={{ paddingBottom: 'calc(8px + env(safe-area-inset-bottom, 0px))' }}
      >
        <a href={`tel:${PHONE_MOBILE.replace(/\s/g, '')}`} className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-rule text-[15px] font-medium text-ink no-underline">
          <Phone size={17} strokeWidth={1.75} aria-hidden="true" />
          {c.contact.call}
        </a>
        <a href={waLink(c.contact.whatsappMessage)} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[#1F8F55] text-[15px] font-medium text-white no-underline">
          <MessageCircle size={17} strokeWidth={2} aria-hidden="true" />
          WhatsApp
        </a>
      </nav>
    </>
  );
}
