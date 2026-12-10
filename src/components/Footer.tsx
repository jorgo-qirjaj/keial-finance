import { Language } from '../types';
import { content } from '../content';
import { NIPT } from '../config';
import { ROUTES, homeRoute } from '../lib/routes';
import { calculatorPage, deadlinesPage, foreignPage } from '../pages-content';
import { Container } from './ui';
import { Logo } from './Logo';

/** Footer with links to every page of the current language, so each one is reachable and crawlable. */
export function Footer({ language }: { language: Language }) {
  const c = content[language];
  const year = new Date().getFullYear();
  const home = homeRoute(language);
  const pageLabel = { calculator: calculatorPage[language].crumb, deadlines: deadlinesPage[language].crumb, foreign: foreignPage.crumb };
  const pages = ROUTES.filter((r) => r.lang === language && r.key !== 'home').map((r) => ({ href: r.path, label: pageLabel[r.key as keyof typeof pageLabel] }));
  const sections = [
    { href: `${home.path}#services`, label: c.nav.services },
    { href: `${home.path}#about`, label: c.nav.about },
    { href: `${home.path}#contact`, label: c.nav.contact },
  ];
  const linkClass = 'no-underline hover:text-ink';

  return (
    <footer className="border-t border-rule bg-white">
      <Container className="grid gap-8 py-10 md:grid-cols-[auto_1fr_1fr_auto] md:gap-12">
        <a href={home.path} aria-label="KEI-AL Auditing" className="no-underline"><Logo /></a>
        <nav aria-label={language === 'en' ? 'Pages' : 'Faqet'}>
          <ul className="space-y-2 text-[14px] text-sub">
            {sections.map((l) => <li key={l.href}><a href={l.href} className={linkClass}>{l.label}</a></li>)}
          </ul>
        </nav>
        <nav aria-label={language === 'en' ? 'Resources' : 'Burime'}>
          <ul className="space-y-2 text-[14px] text-sub">
            {pages.map((l) => <li key={l.href}><a href={l.href} className={linkClass}>{l.label}</a></li>)}
          </ul>
        </nav>
        <ul className="space-y-2 text-[14px] text-sub">
          <li><a href="https://www.facebook.com/keialauditing" target="_blank" rel="noreferrer" className={linkClass}>Facebook</a></li>
          <li><a href="https://www.instagram.com/keialauditing" target="_blank" rel="noreferrer" className={linkClass}>Instagram</a></li>
        </ul>
      </Container>
      <div className="border-t border-rule">
        <Container className="flex flex-col gap-1 py-5 text-[12.5px] text-muted md:flex-row md:justify-between">
          <p className="num">© {year} KEI-AL Auditing SH.P.K. · NIPT {NIPT} · Vlorë</p>
          <p>{c.footer.rights}</p>
        </Container>
      </div>
    </footer>
  );
}
