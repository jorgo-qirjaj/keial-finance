import type { ReactNode } from 'react';
import { ChevronDown, Mail, MessageCircle } from 'lucide-react';
import { Language } from '../types';
import { CONTACT_EMAIL, waLink } from '../config';
import { Route, absoluteUrl, homeRoute } from '../lib/routes';
import { breadcrumbHome, type Faq } from '../pages-content';
import { BarsMotif, Card, Container, LinkButton } from './ui';

/** Structured data for search engines, rendered into the static HTML. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON is escaped so "</script>" inside a string cannot end the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** Compact navy header for inner pages: breadcrumb, H1, intro. */
export function PageHero({ route, crumb, title, intro, children }: {
  route: Route; crumb: string; title: string; intro: string; children?: ReactNode;
}) {
  const home = homeRoute(route.lang);
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(1000px_420px_at_85%_-20%,#24345A_0%,transparent_60%),linear-gradient(180deg,#14213D_0%,#0F1A33_100%)]" />
      <BarsMotif className="pointer-events-none absolute -right-20 -bottom-32 w-[420px] max-w-none" opacity={0.09} />
      <Container className="relative py-12 md:py-16">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[13px] text-white/60">
            <li><a href={home.path} className="text-white/70 no-underline hover:text-white">{breadcrumbHome[route.lang]}</a></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white/90">{crumb}</li>
          </ol>
        </nav>
        <h1 className="mt-5 max-w-[22ch] text-[32px] md:text-[44px] font-semibold leading-[1.1] tracking-[-0.02em]">{title}</h1>
        <p className="mt-4 max-w-[60ch] text-[17px] text-white/75">{intro}</p>
        {children}
      </Container>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: breadcrumbHome[route.lang], item: absoluteUrl(home) },
            { '@type': 'ListItem', position: 2, name: crumb, item: absoluteUrl(route) },
          ],
        }}
      />
    </section>
  );
}

export function PageSection({ title, children, className = '' }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`py-12 md:py-16 ${className}`}>
      <Container>
        {title && <h2 className="mb-6 text-[24px] md:text-[28px] font-semibold leading-tight tracking-[-0.01em]">{title}</h2>}
        {children}
      </Container>
    </section>
  );
}

/** Questions as native disclosure widgets (keyboard accessible, no script), plus FAQPage data for Google. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <>
      <div className="divide-y divide-rule overflow-hidden rounded-[12px] border border-rule bg-white">
        {items.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[16px] font-medium text-ink hover:bg-page [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown size={18} strokeWidth={1.75} className="shrink-0 text-muted transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="px-5 pb-5 text-[15.5px] text-sub">{f.a}</p>
          </details>
        ))}
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />
    </>
  );
}

/** Closing call to action: WhatsApp first, email second. */
export function CtaBand({ language, title, text, message }: { language: Language; title: string; text: string; message: string }) {
  return (
    <Card className="relative overflow-hidden border-ink bg-ink p-6 text-white md:p-8">
      <BarsMotif className="pointer-events-none absolute -right-10 -bottom-16 w-[240px]" opacity={0.12} />
      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-[52ch]">
          <h2 className="text-[22px] font-semibold">{title}</h2>
          <p className="mt-2 text-white/75">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <LinkButton href={waLink(message)} target="_blank" rel="noreferrer" variant="light">
            <MessageCircle size={17} strokeWidth={2} aria-hidden="true" />
            WhatsApp
          </LinkButton>
          <LinkButton href={`mailto:${CONTACT_EMAIL}`} variant="ghost-light">
            <Mail size={17} strokeWidth={1.75} aria-hidden="true" />
            {language === 'en' ? 'Email' : 'Email'}
          </LinkButton>
        </div>
      </div>
    </Card>
  );
}
