import { useMemo } from 'react';
import { CalendarPlus, Download } from 'lucide-react';
import { Route } from '../lib/routes';
import { content } from '../content';
import { SITE_URL } from '../config';
import { upcomingDeadlines } from '../lib/deadlines';
import { deadlinesPage } from '../pages-content';
import { Deadlines } from '../components/Deadlines';
import { DeadlineRow } from '../components/DeadlineRow';
import { Card, LinkButton } from '../components/ui';
import { CtaBand, FaqList, PageHero, PageSection } from '../components/page';

/** Calendar file served next to each page; written at build time by scripts/prerender.mjs. */
export const ICS_PATH = { sq: '/afatet-tatimore.ics', en: '/en/tax-deadlines.ics' } as const;

export function DeadlinesPage({ route }: { route: Route }) {
  const lang = route.lang;
  const t = deadlinesPage[lang];
  const c = content[lang];
  const upcoming = useMemo(() => upcomingDeadlines(c), [c]);
  const webcal = `webcal://${SITE_URL.replace(/^https?:\/\//, '')}${ICS_PATH[lang]}`;
  const google = `https://calendar.google.com/calendar/render?cid=${encodeURIComponent(webcal)}`;

  return (
    <>
      <PageHero route={route} crumb={t.crumb} title={t.title} intro={t.intro} />

      <PageSection>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Card className="p-5 md:p-6">
            <h2 className="text-[17px] font-semibold">{t.upcomingTitle}</h2>
            <ul className="mt-2 divide-y divide-rule">
              {upcoming.map((d, i) => <DeadlineRow key={d.key} d={d} t={c} index={i} />)}
            </ul>
          </Card>

          <Card className="flex flex-col p-5 md:p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-leaf-soft text-leaf">
              <CalendarPlus size={20} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-[20px] font-semibold">{t.calendarTitle}</h2>
            <p className="mt-2 text-[15.5px] text-sub">{t.calendarText}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <LinkButton href={webcal}>{t.apple}</LinkButton>
              <LinkButton href={google} target="_blank" rel="noreferrer" variant="secondary">{t.google}</LinkButton>
            </div>
            <a href={ICS_PATH[lang]} download className="mt-4 inline-flex items-center gap-1.5 text-[14px] text-sub no-underline hover:text-ink hover:underline">
              <Download size={15} strokeWidth={1.75} aria-hidden="true" />
              {t.download}
            </a>
            <p className="mt-auto pt-6 text-[13px] text-muted">{t.note}</p>
          </Card>
        </div>
      </PageSection>

      <PageSection title={t.allTitle} className="pt-0 md:pt-0">
        <Deadlines language={lang} standalone />
      </PageSection>

      <PageSection title={t.faqTitle} className="pt-0 md:pt-0">
        <FaqList items={t.faq} />
      </PageSection>

      <PageSection className="pt-0 md:pt-0">
        <CtaBand language={lang} title={t.ctaTitle} text={t.ctaText} message={c.contact.whatsappMessage} />
      </PageSection>
    </>
  );
}
