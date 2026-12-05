import { useState } from 'react';
import { Link } from 'react-router-dom';
import { asset } from '../lib/asset';
import PageKicker from '../components/PageKicker';
import ScrollDeviceStage from '../components/services/ScrollDeviceStage';
import {
  AuraConnectScreen,
  AuraCrmScreen,
  BrandDesktopScreen,
  ChatbotScreen,
  EcommerceDesktopScreen,
  HospitalAppScreen,
  HospitalDesktopScreen,
} from '../components/services/ShowcaseScreens';

const SERVICES = [
  {
    id: 'hospital',
    label: 'Care websites + apps',
    plain: 'A booking-ready hospital or clinic website, with a matching patient app.',
    audience: 'Hospitals, clinics, Ayurveda & specialty care',
  },
  {
    id: 'branding',
    label: 'Branding websites',
    plain: 'A premium brand site that tells your story and brings people to the showroom.',
    audience: 'Jewellery houses & heritage brands',
  },
  {
    id: 'ecommerce',
    label: 'Ecommerce',
    plain: 'An online boutique for collections, bridal sets, and cart-ready shopping.',
    audience: 'Jewellery & specialty retail',
  },
  {
    id: 'chatbot',
    label: 'Chatbots',
    plain: 'An on-site assistant for FAQs, gold rate, visits, and lead capture.',
    audience: 'Any brand site that gets questions every day',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp + CRM',
    plain: 'Official WhatsApp chat that creates scored leads and follow-ups in CRM.',
    audience: 'Sales teams closing on WhatsApp',
  },
] as const;

const PROCESS = [
  {
    step: '01',
    title: 'Discover',
    body: 'We map your goals, audience, and must-have pages — in plain language, not jargon.',
  },
  {
    step: '02',
    title: 'Design',
    body: 'You review layouts and flows before build. Nothing ships until it feels like your brand.',
  },
  {
    step: '03',
    title: 'Build',
    body: 'We develop the site, app, chatbot, or WhatsApp CRM and show working previews along the way.',
  },
  {
    step: '04',
    title: 'Launch & support',
    body: 'Go-live help, training for your team, and support after launch so you’re never stuck.',
  },
] as const;

const LIVE_EXAMPLES = [
  {
    name: 'CuraBiz care site',
    outcome: 'Patients book and browse care online — same look on the app.',
    href: 'https://hospital-erp-ten.vercel.app/',
    label: 'Open live site',
  },
  {
    name: 'blhissaria.com',
    outcome: 'Brand storytelling and boutique shopping in one premium presence.',
    href: 'https://www.blhissaria.com/',
    label: 'Open live site',
  },
  {
    name: 'Aura Connect',
    outcome: 'WhatsApp conversations become scored CRM leads with follow-ups.',
    href: '/contact/#contact-form',
    label: 'Talk WhatsApp + CRM',
  },
] as const;

const INCLUDED = [
  'Discovery workshop and clear scope',
  'UI design matched to your brand',
  'Responsive website or app build',
  'Content placement and basic SEO setup',
  'Team walkthrough / training',
  'Launch support and post-go-live help',
] as const;

const ADD_ONS = [
  'Patient or customer mobile app UI',
  'On-site chatbot (FAQ, rates, booking)',
  'Aura Connect — WhatsApp Cloud API + CRM',
  'JewelBiz / CuraBiz / RetailBiz go-live',
  'Ongoing maintenance retainer',
] as const;

const SERVICES_FAQ = [
  {
    question: 'What exactly do you build on this page?',
    answer:
      'Five things: care websites + patient apps, branding websites, ecommerce boutiques, on-site chatbots, and WhatsApp + CRM (Aura Connect). Scroll the demos below to try each one.',
  },
  {
    question: 'Do you only work with jewellery and hospitals?',
    answer:
      'Those are our deepest industries — jewellery, healthcare, and specialist retail — because we also ship JewelBiz, CuraBiz, and RetailBiz. We can still build digital projects for related businesses; tell us what you need.',
  },
  {
    question: 'Is this separate from JewelBiz / CuraBiz / RetailBiz?',
    answer:
      'Yes. Our ERPs run your operations. Services here are customer-facing: websites, apps, chatbots, and WhatsApp automation. Many clients use both — ERP inside, digital presence outside.',
  },
  {
    question: 'How long does a website usually take?',
    answer:
      'A focused brand or care site is often a few weeks once content and feedback are ready. Ecommerce, apps, or WhatsApp CRM take longer depending on scope. We give a clear timeline after discovery.',
  },
  {
    question: 'Can we see live examples before we decide?',
    answer:
      'Yes. Use the interactive demos on this page, then open the live links (CuraBiz hospital site, blhissaria.com). We can also walk you through a custom demo on a call.',
  },
  {
    question: 'Do you maintain the site after launch?',
    answer:
      'Yes. We help you go live, train your team, and can stay on for updates, content changes, and technical support under a simple retainer if you want it.',
  },
  {
    question: 'What’s Aura Connect vs a normal chatbot?',
    answer:
      'A chatbot answers questions on your website. Aura Connect uses official WhatsApp (Meta Cloud API), turns chats into scored CRM leads, and runs AI replies, follow-ups, and broadcasts — so sales doesn’t lose conversations.',
  },
  {
    question: 'How do we start?',
    answer:
      'Browse the services below, try a demo, then book a free consultation. We’ll confirm fit, scope, and next steps — no pressure, no jargon.',
  },
] as const;

export default function Services() {
  return (
    <div className="min-h-screen w-full bg-white">
      <Hero />
      <ServiceDirectory />
      <HowWeDeliver />

      <ScrollDeviceStage
        id="hospital"
        tone="ink"
        eyebrow="Care website + app"
        title={
          <>
            Desktop site for patients.
            <em className="mt-1 block italic text-[#FF8A4C]">Same UI language on the app.</em>
          </>
        }
        description="A public care website with booking, departments, and doctors — plus a patient app that feels like the same brand in your pocket."
        audience="Hospitals, clinics, Ayurveda centres, and specialty care practices that need patients to find and book care online."
        points={[
          'Booking-ready care website',
          'Departments, doctors, and patient FAQs',
          'Matching patient app UI',
          'Built to sit alongside CuraBiz when you need HIMS',
        ]}
        tryHint="Tap the website or phone frame to open a full laptop / handset preview. Go deeper and we’ll offer the live link."
        href="https://hospital-erp-ten.vercel.app/"
        hrefLabel="Open live Curabiz site"
        layout="pair"
        urlLabel="hospital-erp-ten.vercel.app"
        browserScreen={<HospitalDesktopScreen />}
        phoneScreen={<HospitalAppScreen />}
        phoneDesignWidth={390}
      />

      <ScrollDeviceStage
        id="branding"
        tone="mist"
        eyebrow="Branding website"
        title={
          <>
            Brand sites that feel
            <em className="mt-1 block italic text-[#FF641F]">as premium as the product.</em>
          </>
        }
        description="Heritage, collections, and showroom conversion — a story-led site that looks expensive because your brand is."
        audience="Jewellery houses and heritage brands that need a serious digital face — not a template with a logo swap."
        points={[
          'Story-led brand homepage',
          'Collections and showroom paths',
          'Premium typography and photography layout',
          'Clear call-to-visit / enquire CTAs',
        ]}
        tryHint="Tap the frame to open a laptop preview. Scroll inside; deeper links offer the live site."
        href="https://www.blhissaria.com/"
        hrefLabel="Open blhissaria.com"
        layout="browser"
        urlLabel="www.blhissaria.com"
        browserScreen={<BrandDesktopScreen />}
      />

      <ScrollDeviceStage
        id="ecommerce"
        tone="light"
        eyebrow="Ecommerce boutique"
        title={
          <>
            Shop experiences that convert
            <em className="mt-1 block italic text-[#FF641F]">without looking generic.</em>
          </>
        }
        description="Product grids, bridal paths, and cart-ready shopping — designed for jewellery and specialty retail, not a one-size marketplace skin."
        audience="Showrooms that want to sell or showcase collections online while keeping a boutique feel."
        points={[
          'Collection and product browsing',
          'Bridal and featured paths',
          'Cart-ready shopping flow',
          'Trust cues (hallmark, craft, store)',
        ]}
        tryHint="Tap the boutique frame to explore products on a laptop. Cart and detail actions can open the live-link prompt."
        href="https://www.blhissaria.com/"
        hrefLabel="Talk ecommerce with us"
        layout="browser"
        urlLabel="jewelecom · boutique"
        browserScreen={<EcommerceDesktopScreen />}
      />

      <ScrollDeviceStage
        id="chatbot"
        tone="ink"
        eyebrow="Conversational chatbot"
        title={
          <>
            Assistants that sell,
            <em className="mt-1 block italic text-[#FF8A4C]">not just answer.</em>
          </>
        }
        description="An on-site assistant for FAQs, gold rate, store info, and lead capture — available when your team isn’t."
        audience="Any brand site where visitors ask the same questions every day — rates, hours, bookings, products."
        points={[
          'FAQ and product guidance',
          'Gold rate / store info flows',
          'Visit booking and lead capture',
          'WhatsApp handoff when needed',
        ]}
        tryHint="Tap the phone to chat inside a handset preview. WhatsApp or book-visit actions can offer the live site."
        href="https://www.blhissaria.com/"
        hrefLabel="See chatbot on live site"
        layout="phone"
        phoneScreen={<ChatbotScreen />}
        phoneDesignWidth={390}
      />

      <ScrollDeviceStage
        id="whatsapp"
        tone="mist"
        eyebrow="WhatsApp + CRM · Aura Connect"
        title={
          <>
            Chat on WhatsApp.
            <em className="mt-1 block italic text-[#128C7E]">Close it in CRM.</em>
          </>
        }
        description="Official Meta Cloud API inbox plus a lead CRM — every chat can become a scored lead with AI replies, follow-ups, and broadcasts."
        audience="Sales and showroom teams who already close deals on WhatsApp and need structure, not another spreadsheet."
        points={[
          'WhatsApp Cloud API multi-number inbox',
          'Auto lead create / merge with Hot–Cold scoring',
          'AI replies in your tone + timed follow-ups',
          'Broadcasts and activity timeline in one CRM',
        ]}
        tryHint="Tap the CRM laptop or WhatsApp phone to expand. Pipeline stages stay in sync from New to Converted."
        href="/contact/#contact-form"
        hrefLabel="Talk WhatsApp + CRM"
        layout="pair"
        urlLabel="aura.connect · crm"
        browserScreen={<AuraCrmScreen />}
        phoneScreen={<AuraConnectScreen />}
        phoneDesignWidth={390}
      />

      <WhatsAppPipeline />
      <LiveOutcomes />
      <WhatsIncluded />
      <ServicesFaq />
      <ClosingCTA />
    </div>
  );
}

function Hero() {
  return (
    <section
      className="relative flex min-h-[560px] w-full items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat md:min-h-[640px]"
      style={{ backgroundImage: `url('${asset('/herobg.webp')}')` }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-[#F7F7F5]/80"
      />

      <div className="relative z-10 mx-auto w-full max-w-[980px] px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
        <PageKicker align="center">SlateBiz Services</PageKicker>

        <p className="mx-auto mt-7 max-w-2xl text-[15px] font-medium leading-relaxed text-slate-700 sm:text-[16px]">
          We build websites, apps, chatbots, and WhatsApp CRM for jewellery, hospitals, and
          retailers.
        </p>

        <h1 className="mt-5 font-serif font-normal leading-[1.08] tracking-[-0.02em] text-slate-900">
          <span className="block text-[clamp(2rem,4.6vw,3.35rem)]">
            Digital products worth
          </span>
          <span className="mt-1 block text-[clamp(2rem,4.6vw,3.35rem)] italic text-[#FF641F]">
            the brand behind the counter.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-[1.7] text-slate-600 sm:text-[16px]">
          Same craft as JewelBiz, CuraBiz, and RetailBiz — built to be understood in seconds, then
          explored in live demos below.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#directory"
            className="inline-flex h-[50px] w-full items-center justify-center rounded-[10px] bg-[#FF641F] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#E55A18] sm:w-auto sm:min-w-[168px]"
          >
            Browse services
          </a>
          <Link
            to="/contact/#contact-form"
            className="inline-flex h-[50px] w-full items-center justify-center rounded-[10px] border border-slate-900 bg-white px-6 text-[14px] font-semibold text-slate-900 transition-colors hover:bg-slate-50 sm:w-auto sm:min-w-[168px]"
          >
            Talk about a project
          </Link>
        </div>

        <div className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-slate-900/10 pt-7">
          {SERVICES.map((s, i) => (
            <span key={s.id} className="inline-flex items-center gap-5">
              {i > 0 ? (
                <span className="hidden text-slate-300 sm:inline" aria-hidden>
                  ·
                </span>
              ) : null}
              <a
                href={`#${s.id}`}
                className="text-[12px] font-medium tracking-[0.02em] text-slate-600 transition hover:text-[#FF641F] sm:text-[13px]"
              >
                {s.label}
              </a>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceDirectory() {
  return (
    <section id="directory" className="scroll-mt-header border-b border-slate-100 bg-[#F7F7F5]">
      <div className="mx-auto max-w-[1180px] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-2xl">
          <PageKicker tone="orange">Service directory</PageKicker>
          <h2 className="mt-4 font-serif text-[clamp(1.65rem,3vw,2.25rem)] leading-[1.15] tracking-[-0.02em] text-[#171717]">
            Five services.
            <em className="italic text-[#FF641F]"> One place to understand them.</em>
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-slate-600">
            Pick a line, read the plain English, jump to the interactive demo.
          </p>
        </div>

        <div className="mt-10 divide-y divide-slate-200/90 border-y border-slate-200/90">
          {SERVICES.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group grid grid-cols-1 gap-2 py-6 transition sm:grid-cols-[72px_1fr_auto] sm:items-baseline sm:gap-6"
            >
              <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0C69B6]">
                0{index + 1}
              </span>
              <div className="min-w-0">
                <p className="font-serif text-[22px] leading-tight text-slate-900 transition-colors group-hover:text-[#FF641F] sm:text-[24px]">
                  {item.label}
                </p>
                <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-slate-600">{item.plain}</p>
                <p className="mt-2 text-[12px] text-slate-500">
                  <span className="font-medium text-slate-700">Who it&apos;s for · </span>
                  {item.audience}
                </p>
              </div>
              <span className="pt-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#FF641F] opacity-80 transition group-hover:opacity-100 sm:justify-self-end">
                View demo →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowWeDeliver() {
  return (
    <section className="border-b border-slate-100 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <PageKicker tone="blue">How we deliver</PageKicker>
          <h2 className="mt-4 font-serif text-[clamp(1.65rem,3vw,2.25rem)] leading-[1.15] tracking-[-0.02em] text-[#171717]">
            A clear process
            <em className="italic text-[#0C69B6]"> from first call to go-live.</em>
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-slate-600">
            So you always know what happens next — whether you run a showroom or a hospital floor.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PROCESS.map((item, i) => (
            <div key={item.step} className="relative">
              {i < PROCESS.length - 1 ? (
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-[28px] top-8 hidden h-px w-[calc(100%-28px)] bg-slate-200 lg:block"
                />
              ) : null}
              <p className="font-serif text-[1.75rem] leading-none tracking-tight text-[#FF641F]">
                {item.step}
              </p>
              <h3 className="mt-4 text-[15px] font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-600">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatsAppPipeline() {
  const stages = ['New', 'Contacted', 'Qualified', 'Negotiation', 'Converted'] as const;
  const pillars = [
    {
      title: 'WhatsApp Cloud API',
      body: 'Official Meta channel — multi-number inbox, media, templates, and delivery receipts.',
    },
    {
      title: 'Lead CRM',
      body: 'Auto-create / merge leads, score Hot–Cold, assign owners, full activity timeline.',
    },
    {
      title: 'AI + follow-ups',
      body: 'Replies in your tone, then nurtures silent leads until Converted or opt-out.',
    },
  ];

  return (
    <section className="relative overflow-hidden border-t border-slate-100 bg-white py-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#E8F8F0] to-transparent" />
      <div className="relative mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[720px] text-center">
          <PageKicker align="center" tone="green">
            From first ping to booked
          </PageKicker>
          <h2 className="mt-4 font-serif text-[clamp(1.55rem,2.8vw,2.15rem)] leading-[1.15] text-slate-900">
            WhatsApp conversations,
            <em className="italic text-[#075E54]"> CRM pipeline underneath.</em>
          </h2>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {stages.map((stage, i) => (
              <div key={stage} className="flex items-center gap-2 sm:gap-2.5">
                <span
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold ${
                    i === stages.length - 1
                      ? 'bg-[#25D366] text-white shadow-[0_8px_20px_rgba(37,211,102,0.28)]'
                      : 'bg-[#F4F7F5] text-slate-800 ring-1 ring-[#25D366]/15'
                  }`}
                >
                  {stage}
                </span>
                {i < stages.length - 1 ? (
                  <span className="hidden text-[#25D366]/50 sm:inline" aria-hidden>
                    →
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-slate-100 pt-10 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title}>
              <h3 className="text-[15px] font-semibold text-slate-900">{p.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-600">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LiveOutcomes() {
  return (
    <section className="border-t border-slate-100 bg-[#F7F7F5] py-16 sm:py-20">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <PageKicker tone="orange">What this looks like live</PageKicker>
          <h2 className="mt-4 font-serif text-[clamp(1.65rem,3vw,2.25rem)] leading-[1.15] tracking-[-0.02em] text-[#171717]">
            Real builds.
            <em className="italic text-[#FF641F]"> Not mockups in a pitch deck.</em>
          </h2>
        </div>

        <div className="mt-10 divide-y divide-slate-200/90 border-y border-slate-200/90">
          {LIVE_EXAMPLES.map((ex) => (
            <div
              key={ex.name}
              className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
            >
              <div className="min-w-0">
                <p className="text-[15px] font-semibold text-slate-900">{ex.name}</p>
                <p className="mt-1 max-w-xl text-[13.5px] leading-relaxed text-slate-600">
                  {ex.outcome}
                </p>
              </div>
              {ex.href.startsWith('http') ? (
                <a
                  href={ex.href}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0C69B6] hover:text-[#FF641F]"
                >
                  {ex.label} →
                </a>
              ) : (
                <Link
                  to={ex.href}
                  className="shrink-0 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#0C69B6] hover:text-[#FF641F]"
                >
                  {ex.label} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatsIncluded() {
  return (
    <section id="capabilities" className="border-t border-slate-100 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <PageKicker tone="blue">Engagement detail</PageKicker>
        <h2 className="mt-4 max-w-3xl font-serif text-[clamp(1.7rem,3.2vw,2.4rem)] leading-[1.12] text-slate-900">
          Included with every engagement —
          <em className="italic text-[#0C69B6]"> plus optional add-ons.</em>
        </h2>
        <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-slate-600">
          So you know what you’re paying for before we write a line of code.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#FF641F]">
              Always included
            </h3>
            <ul className="mt-5 space-y-3">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14px] leading-relaxed text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0C69B6]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#0C69B6]">
              Optional add-ons
            </h3>
            <ul className="mt-5 space-y-3">
              {ADD_ONS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14px] leading-relaxed text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF641F]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-slate-100 bg-[#F7F7F5] py-16 sm:py-20">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-16">
          <div>
            <PageKicker tone="orange">FAQ</PageKicker>
            <h2 className="mt-4 font-serif text-[clamp(1.65rem,3vw,2.2rem)] leading-[1.15] text-[#171717]">
              Plain answers
              <em className="block italic text-[#FF641F]">before you book a call.</em>
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[#4B5563]">
              For owners, managers, and anyone who just wants to know what we actually do.
            </p>
            <Link
              to="/contact/#contact-form"
              className="mt-8 inline-flex h-[48px] items-center justify-center rounded-[10px] bg-[#0C69B6] px-5 text-[13px] font-semibold text-white transition hover:bg-[#0C69B6]/90"
            >
              Still unsure? Ask us
            </Link>
          </div>

          <div>
            {SERVICES_FAQ.map((faq, index) => (
              <div key={faq.question} className="border-b border-slate-200 py-5">
                <button
                  type="button"
                  className="flex w-full items-start gap-4 text-left"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  aria-expanded={openIndex === index}
                >
                  <span className="w-4 shrink-0 text-[18px] font-light text-[#4B5563]">
                    {openIndex === index ? '−' : '+'}
                  </span>
                  <span className="text-[15px] font-medium text-[#171717]">{faq.question}</span>
                </button>
                {openIndex === index ? (
                  <p className="mt-3 pl-8 text-[13px] leading-[1.65] text-[#4B5563]">{faq.answer}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ClosingCTA() {
  return (
    <section className="bg-[#0B1C2C] py-20">
      <div className="mx-auto max-w-[820px] px-4 text-center sm:px-6">
        <h2 className="font-serif text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.1] text-white">
          Ready to build something
          <em className="mt-1 block italic text-[#FF8A4C]">your customers will use?</em>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-slate-300">
          Tell us what you need — site, app, chatbot, or WhatsApp CRM. We’ll scope it clearly and
          show you the path.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/contact/#contact-form"
            className="inline-flex min-h-[50px] w-full items-center justify-center rounded-[10px] bg-[#FF641F] px-6 text-[14px] font-semibold text-white hover:bg-[#E55A18] sm:w-auto"
          >
            Book a free consultation
          </Link>
          <a
            href="#directory"
            className="inline-flex min-h-[50px] w-full items-center justify-center rounded-[10px] border border-white/25 px-6 text-[14px] font-semibold text-white hover:bg-white/5 sm:w-auto"
          >
            Back to services
          </a>
        </div>
      </div>
    </section>
  );
}
