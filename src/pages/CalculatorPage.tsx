import { Route } from '../lib/routes';
import { content } from '../content';
import { calculatorPage } from '../pages-content';
import { Calculator } from '../components/Calculator';
import { CtaBand, FaqList, PageHero, PageSection } from '../components/page';

export function CalculatorPage({ route }: { route: Route }) {
  const lang = route.lang;
  const t = calculatorPage[lang];

  return (
    <>
      <PageHero route={route} crumb={t.crumb} title={t.title} intro={t.intro} />

      <PageSection className="pb-0 md:pb-0">
        <Calculator language={lang} standalone />
      </PageSection>

      <PageSection>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <div className="min-w-0">
            <h2 className="mb-5 text-[24px] font-semibold">{t.ratesTitle}</h2>
            <div className="overflow-x-auto rounded-[12px] border border-rule bg-white">
              <table className="w-full text-[15px]">
                <tbody>
                  {t.rates.map(([label, value]) => (
                    <tr key={label} className="border-b border-rule last:border-0">
                      <th scope="row" className="px-5 py-3 text-left font-normal text-sub">{label}</th>
                      <td className="num px-5 py-3 text-right text-ink">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="min-w-0">
            <h2 className="mb-5 text-[24px] font-semibold">{t.howTitle}</h2>
            <ul className="space-y-3 text-[16px] text-sub">
              {t.how.map((line) => (
                <li key={line} className="rounded-[10px] border border-rule bg-white px-5 py-4">{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </PageSection>

      <PageSection title={t.faqTitle} className="pt-0 md:pt-0">
        <FaqList items={t.faq} />
      </PageSection>

      <PageSection className="pt-0 md:pt-0">
        <CtaBand language={lang} title={t.ctaTitle} text={t.ctaText} message={content[lang].contact.whatsappMessage} />
      </PageSection>
    </>
  );
}
