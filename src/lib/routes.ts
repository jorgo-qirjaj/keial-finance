import { Language } from '../types';
import { SITE_URL } from '../config';

/**
 * Every page on the site, with its address and the head tags search engines read.
 * scripts/prerender.mjs writes one static HTML file per route and builds sitemap.xml from this list.
 * Pages that share a `key` are translations of each other (hreflang alternates, language switch).
 */
export type PageKey = 'home' | 'calculator' | 'deadlines' | 'foreign';

export interface Route {
  key: PageKey;
  lang: Language;
  path: string;
  title: string;
  description: string;
}

export const ROUTES: Route[] = [
  {
    key: 'home',
    lang: 'sq',
    path: '/',
    title: 'Kontabilist dhe auditues ligjor në Vlorë | KEI-AL Auditing',
    description:
      'Zyrë kontabiliteti dhe auditimi në Vlorë që nga 2013: kontabilist për biznese, auditim ligjor, deklarata TVSH, paga dhe tatime. Na shkruani në WhatsApp.',
  },
  {
    key: 'home',
    lang: 'en',
    path: '/en/',
    title: 'Accountant and Statutory Auditor in Vlorë | KEI-AL Auditing',
    description:
      'Accounting and audit office in Vlorë since 2013: bookkeeping, statutory audit, VAT returns, payroll and tax for businesses across Albania. Message us on WhatsApp.',
  },
  {
    key: 'calculator',
    lang: 'sq',
    path: '/kalkulator-page-neto/',
    title: 'Kalkulatori i pagës neto 2026, nga bruto në neto | KEI-AL',
    description:
      'Llogaritni pagën neto nga paga bruto me normat e 2026: sigurimet shoqërore e shëndetësore, TAP-i dhe kostoja totale e punëdhënësit. Falas.',
  },
  {
    key: 'calculator',
    lang: 'en',
    path: '/en/net-salary-calculator/',
    title: 'Albania Net Salary Calculator 2026, Gross to Net | KEI-AL',
    description:
      'Work out net pay from a gross salary in Albania with 2026 rates: social and health insurance, payroll tax (TAP) and total employer cost. Free.',
  },
  {
    key: 'deadlines',
    lang: 'sq',
    path: '/afatet-tatimore/',
    title: 'Afatet tatimore 2026–2027: TVSH, listëpagesa, tatim fitimi | KEI-AL',
    description:
      'Kalendari i afateve tatimore në Shqipëri: deklarata e TVSH-së, listëpagesa, tatimi mbi fitimin dhe pasqyrat financiare në QKB. Shtojini në kalendarin tuaj.',
  },
  {
    key: 'deadlines',
    lang: 'en',
    path: '/en/tax-deadlines/',
    title: 'Albania Tax Deadlines 2026–2027: VAT, Payroll, Corporate Tax | KEI-AL',
    description:
      'Tax filing deadlines in Albania: VAT returns, payroll and contributions, corporate income tax and QKB financial statements. Add them to your calendar.',
  },
  {
    key: 'foreign',
    lang: 'en',
    path: '/en/accountant-albania/',
    title: 'Accountant and Auditor in Albania for Foreign Companies | KEI-AL',
    description:
      'Licensed accounting and statutory audit firm in Albania since 2013: bookkeeping, IFRS reporting, VAT, payroll and fiscal representation, in English.',
  },
];

export const absoluteUrl = (route: Route) => `${SITE_URL}${route.path}`;

export const homeRoute = (lang: Language) => ROUTES.find((r) => r.key === 'home' && r.lang === lang)!;

export const routeFor = (key: PageKey, lang: Language) => ROUTES.find((r) => r.key === key && r.lang === lang);

/** The page for an address. Unknown addresses fall back to the home page of the matching language. */
export function routeFromLocation(loc: { pathname: string; search?: string }): Route {
  const path = loc.pathname.endsWith('/') ? loc.pathname : `${loc.pathname}/`;
  const exact = ROUTES.find((r) => r.path === path);
  if (exact) return exact;
  const legacyEn = new URLSearchParams(loc.search ?? '').get('lang') === 'en';
  return homeRoute(/^\/en\//.test(path) || legacyEn ? 'en' : 'sq');
}

/** The same page in another language, or that language's home page when there is no translation. */
export const counterpart = (route: Route, lang: Language) => routeFor(route.key, lang) ?? homeRoute(lang);

/** hreflang alternates for a page: each translation, plus x-default (the Albanian version when there is one). */
export function alternates(route: Route) {
  const set = ROUTES.filter((r) => r.key === route.key);
  const xDefault = set.find((r) => r.lang === 'sq') ?? route;
  return [...set.map((r) => ({ hreflang: r.lang, href: absoluteUrl(r) })), { hreflang: 'x-default', href: absoluteUrl(xDefault) }];
}
