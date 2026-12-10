import { Check, MessageCircle } from 'lucide-react';
import { Route } from '../lib/routes';
import { waLink } from '../config';
import { foreignPage as t } from '../pages-content';
import { Card, LinkButton } from '../components/ui';
import { CtaBand, FaqList, PageHero, PageSection } from '../components/page';

/** English-only landing page for foreign-owned companies in Albania. */
export function ForeignPage({ route }: { route: Route }) {
  return (
    <>
      <PageHero route={route} crumb={t.crumb} title={t.title} intro={t.intro}>
        <div className="mt-8">
          <LinkButton href={waLink(t.whatsappMessage)} target="_blank" rel="noreferrer" variant="light">
            <MessageCircle size={17} strokeWidth={2} aria-hidden="true" />
            Message us on WhatsApp
          </LinkButton>
        </div>
      </PageHero>

      <PageSection title={t.servicesTitle}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.map((s) => (
            <li key={s.title}>
              <Card className="h-full p-5">
                <p className="font-semibold">{s.title}</p>
                <p className="mt-1.5 text-[15px] text-sub">{s.text}</p>
              </Card>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection title={t.whyTitle} className="border-y border-rule bg-white">
        <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {t.why.map((w) => (
            <li key={w.title} className="flex gap-3">
              <Check size={20} strokeWidth={2.25} className="mt-0.5 shrink-0 text-leaf" aria-hidden="true" />
              <div>
                <p className="font-semibold">{w.title}</p>
                <p className="mt-0.5 text-[15px] text-sub">{w.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection title={t.stepsTitle}>
        <ol className="grid gap-4 md:grid-cols-3">
          {t.steps.map((step, i) => (
            <li key={step}>
              <Card className="h-full p-5">
                <span className="num flex h-8 w-8 items-center justify-center rounded-full bg-ink text-[14px] text-white">{i + 1}</span>
                <p className="mt-4 text-[15.5px]">{step}</p>
              </Card>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection title={t.faqTitle} className="pt-0 md:pt-0">
        <FaqList items={t.faq} />
      </PageSection>

      <PageSection className="pt-0 md:pt-0">
        <CtaBand language={route.lang} title={t.ctaTitle} text={t.ctaText} message={t.whatsappMessage} />
      </PageSection>
    </>
  );
}
