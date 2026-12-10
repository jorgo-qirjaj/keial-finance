/**
 * Copy for the standalone pages (calculator, deadlines, foreign companies).
 * Figures match src/lib/tax.ts and the deadlines in src/content.ts; change them together each January.
 */

export interface Faq { q: string; a: string }

export const calculatorPage = {
  sq: {
    crumb: 'Kalkulatori i pagës',
    title: 'Kalkulatori i pagës neto 2026',
    intro: 'Shkruani pagën bruto mujore dhe shihni pagën neto, kontributet, tatimin mbi pagën dhe koston totale të punëdhënësit, me normat e 2026.',
    ratesTitle: 'Normat e 2026',
    rates: [
      ['Paga minimale', '50.000 lekë në muaj'],
      ['Tavani i kontributeve shoqërore', '186.416 lekë në muaj'],
      ['Sigurime shoqërore', '9,5% punëmarrësi · 15% punëdhënësi'],
      ['Sigurime shëndetësore', '1,7% punëmarrësi · 1,7% punëdhënësi'],
      ['Tatimi mbi pagën (TAP), deri 50.000 lekë', '0%'],
      ['TAP, 50.001–60.000 lekë', '13% e pjesës mbi 35.000 lekë'],
      ['TAP, 60.001–200.000 lekë', '13% e pjesës mbi 30.000 lekë'],
      ['TAP, mbi 200.000 lekë', '22.100 lekë + 23% e pjesës mbi 200.000 lekë'],
      ['Tatimi mbi dividentin', '8%'],
    ],
    howTitle: 'Si llogaritet paga neto',
    how: [
      'Paga neto = paga bruto − sigurimet shoqërore dhe shëndetësore të punëmarrësit − TAP.',
      'Kostoja totale e punëdhënësit = paga bruto + 16,7% kontribute (15% shoqërore dhe 1,7% shëndetësore).',
      'Kontributet shoqërore llogariten mbi pagën bruto, por jo më pak se paga minimale dhe jo më shumë se tavani. Sigurimet shëndetësore llogariten mbi gjithë pagën.',
    ],
    faqTitle: 'Pyetje të shpeshta',
    faq: [
      { q: 'Sa është paga minimale në 2026?', a: '50.000 lekë në muaj, nga 1 janari 2026.' },
      { q: 'Sa është tavani i kontributeve shoqërore në 2026?', a: '186.416 lekë në muaj. Mbi këtë shumë sigurimet shoqërore nuk rriten; sigurimet shëndetësore llogariten mbi gjithë pagën.' },
      { q: 'A paguhet tatim mbi pagën deri në 50.000 lekë?', a: 'Jo. Pagat bruto deri në 50.000 lekë në muaj nuk paguajnë TAP.' },
      { q: 'Sa kushton një punonjës për punëdhënësin?', a: 'Paga bruto plus 16,7% kontribute. Për një pagë bruto 80.000 lekë, kostoja totale është 93.360 lekë.' },
    ] as Faq[],
    ctaTitle: 'Ju duhet listëpagesa për biznesin tuaj?',
    ctaText: 'Përgatisim listëpagesat, kontributet dhe deklarimet mujore për biznese në të gjithë Shqipërinë.',
  },
  en: {
    crumb: 'Net salary calculator',
    title: 'Albania net salary calculator 2026',
    intro: 'Enter a monthly gross salary to see net pay, contributions, payroll tax and the total cost to the employer, using 2026 rates.',
    ratesTitle: '2026 rates',
    rates: [
      ['Minimum wage', 'ALL 50,000 a month'],
      ['Social insurance ceiling', 'ALL 186,416 a month'],
      ['Social insurance', '9.5% employee · 15% employer'],
      ['Health insurance', '1.7% employee · 1.7% employer'],
      ['Payroll tax (TAP), up to ALL 50,000', '0%'],
      ['TAP, ALL 50,001–60,000', '13% of the amount above ALL 35,000'],
      ['TAP, ALL 60,001–200,000', '13% of the amount above ALL 30,000'],
      ['TAP, above ALL 200,000', 'ALL 22,100 + 23% of the amount above ALL 200,000'],
      ['Dividend tax', '8%'],
    ],
    howTitle: 'How net pay is calculated',
    how: [
      'Net pay = gross salary − employee social and health insurance − payroll tax (TAP).',
      'Total employer cost = gross salary + 16.7% contributions (15% social, 1.7% health).',
      'Social insurance is charged on gross pay, but on no less than the minimum wage and no more than the ceiling. Health insurance applies to the full salary.',
    ],
    faqTitle: 'Common questions',
    faq: [
      { q: 'What is the minimum wage in Albania in 2026?', a: 'ALL 50,000 a month, from 1 January 2026.' },
      { q: 'What is the social insurance ceiling in 2026?', a: 'ALL 186,416 a month. Social insurance does not rise above it; health insurance applies to the full salary.' },
      { q: 'Is payroll tax due on salaries up to ALL 50,000?', a: 'No. Gross salaries up to ALL 50,000 a month pay no TAP.' },
      { q: 'How much does an employee cost the employer?', a: 'Gross salary plus 16.7% contributions. For a gross salary of ALL 80,000, the total cost is ALL 93,360.' },
    ] as Faq[],
    ctaTitle: 'Need payroll for your business?',
    ctaText: 'We prepare payroll, contributions and monthly filings for businesses across Albania.',
  },
};

export const deadlinesPage = {
  sq: {
    crumb: 'Afatet tatimore',
    title: 'Afatet tatimore 2026–2027',
    intro: 'Afatet kryesore për çdo biznes në Shqipëri. Datat e radhës llogariten nga data e sotme.',
    upcomingTitle: 'Afatet e radhës',
    allTitle: 'Të gjitha afatet',
    calendarTitle: 'Shtojini në kalendarin tuaj',
    calendarText: 'Afatet mujore dhe vjetore shfaqen në telefon ose kompjuter, me kujtesë dy ditë përpara. Abonimi përditësohet vetë.',
    apple: 'iPhone, Mac, Outlook',
    google: 'Google Calendar',
    download: 'Shkarkoni skedarin .ics',
    note: 'Kalendar orientues. Kur afati bie në ditë pushimi, verifikoni datën e saktë me kontabilistin tuaj.',
    faqTitle: 'Pyetje të shpeshta',
    faq: [
      { q: 'Deri kur dorëzohet deklarata e TVSH-së?', a: 'Çdo muaj, deri më 14 të muajit pasardhës.' },
      { q: 'Deri kur deklarohen listëpagesa dhe kontributet?', a: 'Çdo muaj, deri më 20 të muajit pasardhës.' },
      { q: 'Kur dorëzohet deklarata vjetore e tatimit mbi fitimin?', a: 'Deri më 31 mars të vitit pasardhës, bashkë me pasqyrat financiare në Administratën Tatimore.' },
      { q: 'Kur depozitohen pasqyrat financiare në QKB?', a: 'Deri më 31 korrik të vitit pasardhës.' },
    ] as Faq[],
    ctaTitle: 'I ndjekim afatet për ju',
    ctaText: 'Deklarojmë TVSH-në, listëpagesat dhe tatimin mbi fitimin në kohë, për biznese në të gjithë Shqipërinë.',
  },
  en: {
    crumb: 'Tax deadlines',
    title: 'Albania tax deadlines 2026–2027',
    intro: 'The key filing dates for every business in Albania. Upcoming dates are worked out from today.',
    upcomingTitle: 'Upcoming deadlines',
    allTitle: 'All deadlines',
    calendarTitle: 'Add them to your calendar',
    calendarText: 'Monthly and annual deadlines appear on your phone or computer, with a reminder two days before. The subscription updates itself.',
    apple: 'iPhone, Mac, Outlook',
    google: 'Google Calendar',
    download: 'Download the .ics file',
    note: 'Indicative calendar. When a deadline falls on a non-working day, confirm the exact date with your accountant.',
    faqTitle: 'Common questions',
    faq: [
      { q: 'When is the VAT return due in Albania?', a: 'Monthly, by the 14th of the following month.' },
      { q: 'When are payroll and contributions due?', a: 'Monthly, by the 20th of the following month.' },
      { q: 'When is the annual corporate income tax return due?', a: 'By 31 March of the following year, together with the financial statements, to the Tax Administration.' },
      { q: 'When are financial statements filed at QKB?', a: 'By 31 July of the following year.' },
    ] as Faq[],
    ctaTitle: 'We track the deadlines for you',
    ctaText: 'We file VAT, payroll and corporate income tax on time for businesses across Albania.',
  },
};

export const foreignPage = {
  crumb: 'For foreign companies',
  title: 'Accountant and statutory auditor in Albania for foreign companies',
  intro: 'KEI-AL Auditing is a licensed accounting and audit firm, based in Vlorë and working with companies across Albania since 2013. We report in English and work to ISA and IFRS.',
  servicesTitle: 'What we handle',
  services: [
    { title: 'Statutory audit', text: 'Independent audits of annual financial statements under ISA, for shareholders, banks and the authorities.' },
    { title: 'Bookkeeping and financial statements', text: 'Monthly bookkeeping and annual statements under Albanian standards (SKK) and IFRS.' },
    { title: 'VAT and corporate income tax', text: 'Monthly VAT returns, sales and purchase ledgers, and the annual corporate income tax return.' },
    { title: 'Payroll', text: 'Monthly payroll, social and health insurance filings, hiring and termination notices.' },
    { title: 'Fiscal representation', text: 'Fiscal representation in Albania for non-resident companies.' },
    { title: 'Advisory', text: 'Business plans, feasibility studies, valuations and support with company liquidation.' },
  ],
  whyTitle: 'Why work with us',
  why: [
    { title: 'Registered statutory auditor', text: 'Arqile Mishtaku is statutory auditor no. 74 in the IEKA public register (since 2000); KEI-AL Auditing is registered audit firm no. 376.' },
    { title: 'In English', text: 'Reports, statements and correspondence in English as well as Albanian.' },
    { title: 'One team', text: 'Audit, accounting, tax and payroll in one place, with one point of contact.' },
    { title: 'Quick to reach', text: 'Replies within the working day on WhatsApp, email or phone.' },
  ],
  stepsTitle: 'How to start',
  steps: [
    'Send us your company details and what you need, on WhatsApp or by email.',
    'We confirm the scope, timing and fees.',
    'We take over the filings and send you reports in English.',
  ],
  faqTitle: 'Common questions',
  faq: [
    { q: 'Do you work with companies outside Vlorë?', a: 'Yes. We work with companies across Albania by WhatsApp, email and phone.' },
    { q: 'Can we receive reports in English?', a: 'Yes. Reports, financial statements and correspondence are available in English and Albanian.' },
    { q: 'Can you act as fiscal representative for a non-resident company?', a: 'Yes. Fiscal representation for non-resident companies is part of our tax services.' },
    { q: 'Which standards do you follow?', a: 'Audits under International Standards on Auditing (ISA); reporting under IFRS and Albanian accounting standards (SKK).' },
  ] as Faq[],
  ctaTitle: 'Tell us about your company',
  ctaText: 'Message us on WhatsApp or email with your company details and we will reply within the working day.',
  whatsappMessage: 'Hello, we are a foreign company in Albania and would like to discuss accounting and audit services.',
};

export const breadcrumbHome = { sq: 'Kreu', en: 'Home' };
