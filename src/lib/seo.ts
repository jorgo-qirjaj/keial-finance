import { Language } from '../types';
import { SITE_URL } from '../config';

/**
 * Per-language page metadata. Used by the app when the language changes in the browser,
 * and by scripts/prerender.mjs when it writes the static HTML for / and /en/.
 */
export const SEO: Record<Language, { path: string; title: string; description: string; locale: string }> = {
  sq: {
    path: '/',
    title: 'Kontabilist dhe auditues ligjor në Vlorë | KEI-AL Auditing',
    description:
      'Zyrë kontabiliteti dhe auditimi në Vlorë që nga 2013: kontabilist për biznese, auditim ligjor, deklarata TVSH, paga dhe tatime. Na shkruani në WhatsApp.',
    locale: 'sq_AL',
  },
  en: {
    path: '/en/',
    title: 'Accountant and Statutory Auditor in Vlorë | KEI-AL Auditing',
    description:
      'Accounting and audit office in Vlorë since 2013: bookkeeping, statutory audit, VAT returns, payroll and tax for businesses across Albania. Message us on WhatsApp.',
    locale: 'en_US',
  },
};

export const canonicalUrl = (lang: Language) => `${SITE_URL}${SEO[lang].path}`;

/** /en/ (or the legacy ?lang=en) opens English; everything else is Albanian. */
export function languageFromLocation(loc: { pathname: string; search: string }): Language {
  if (/^\/en(\/|$)/.test(loc.pathname)) return 'en';
  return new URLSearchParams(loc.search).get('lang') === 'en' ? 'en' : 'sq';
}
