export type ServiceId = 'branding' | 'hospital' | 'ecommerce' | 'chatbot' | 'whatsapp';

export type Service = {
  id: ServiceId;
  /** What the customer does. Used in the industry table and the project brief. */
  action: string;
  name: string;
  /** Fits on one line in the hero list. */
  short: string;
  line: string;
  lead: string;
  audience: string;
  points: string[];
  tryIt: string;
  link: { href: string; label: string };
};

const CONTACT = '/contact/#contact-form';

/** Ordered the way a customer meets the business. */
export const SERVICES: Service[] = [
  {
    id: 'branding',
    action: 'find you',
    name: 'Branding websites',
    short: 'Branding websites',
    line: 'Tell your story and bring people to the showroom.',
    lead: 'A site that looks as considered as what you sell. Your history, your collections and a clear way to visit.',
    audience: 'Jewellery houses and heritage brands',
    points: [
      'Story-led homepage',
      'Collections and showroom pages',
      'Typography and photography laid out for your brand',
      'Clear ways to visit or enquire',
    ],
    tryIt: 'Built for B.L. Hissaria Jewellers.',
    link: { href: 'https://www.blhissaria.com/', label: 'Visit blhissaria.com' },
  },
  {
    id: 'hospital',
    action: 'book visits',
    name: 'Care websites and patient apps',
    short: 'Care websites and apps',
    line: 'Patients find a doctor and book, online or in your app.',
    lead: 'Patients find the right doctor and book online. The app on their phone looks and works like the same hospital.',
    audience: 'Hospitals, clinics, Ayurveda centres and specialty practices',
    points: [
      'Website with online booking',
      'Departments, doctors and patient FAQs',
      'Patient app in the same design',
      'Works alongside CuraBiz, our hospital software',
    ],
    tryIt: 'Open Departments or Doctors on the website, or tap through the app.',
    link: { href: 'https://hospital-erp-ten.vercel.app/', label: 'Visit the live hospital site' },
  },
  {
    id: 'ecommerce',
    action: 'buy online',
    name: 'Online stores',
    short: 'Online stores',
    line: 'Sell your collections online, from browsing to checkout.',
    lead: 'Customers browse your collections and fill a cart in a store that feels like your own shop floor.',
    audience: 'Showrooms and specialty retailers who want to sell or show collections online',
    points: [
      'Collection and product browsing',
      'Bridal and featured collections',
      'Cart-ready shopping',
      'Hallmark, craft and store details that build trust',
    ],
    tryIt: 'Pick a product to see where it leads.',
    link: { href: CONTACT, label: 'Talk to us about a store' },
  },
  {
    id: 'chatbot',
    action: 'ask questions',
    name: 'Website chatbots',
    short: 'Website chatbots',
    line: 'Answers questions on your site and takes visit requests.',
    lead: 'It answers the questions your team hears all day, and takes down details when someone is ready to buy.',
    audience: 'Any business whose website visitors ask the same things every day',
    points: [
      'FAQs and product guidance',
      'Gold rate, timings and address',
      'Visit booking and lead capture',
      'Handover to WhatsApp',
    ],
    tryIt: 'Tap a question in the chat to see how it replies.',
    link: { href: 'https://www.blhissaria.com/', label: 'Try it on blhissaria.com' },
  },
  {
    id: 'whatsapp',
    action: 'message you',
    name: 'WhatsApp and CRM',
    short: 'WhatsApp and CRM',
    line: 'Turns WhatsApp chats into leads your team can follow up.',
    lead: 'Aura Connect turns every WhatsApp chat into a lead your team can see, score and follow up.',
    audience: 'Sales and showroom teams who already close deals on WhatsApp',
    points: [
      'One inbox for several WhatsApp numbers, on the official Meta Cloud API',
      'Leads created, merged and scored from hot to cold',
      'AI replies in your tone, with timed follow-ups',
      'Broadcasts and a full activity timeline',
    ],
    tryIt: 'Pick a lead in the CRM, or send a message on the phone.',
    link: { href: CONTACT, label: 'Ask about Aura Connect' },
  },
];

export const LEAD_STAGES = ['New', 'Contacted', 'Qualified', 'Negotiation', 'Converted'];

export type IndustryId = 'jewellers' | 'hospitals' | 'retailers';

export type Industry = {
  id: IndustryId;
  label: string;
  /** Completes "I run a …" in the project brief. */
  brief: string;
  /** null means this one is rarely needed in the industry. */
  gets: Record<ServiceId, string | null>;
  erp: { name: string; does: string; href: string; comingSoon?: boolean };
};

export const INDUSTRIES: Industry[] = [
  {
    id: 'jewellers',
    label: 'Jewellers',
    brief: 'jewellery business',
    gets: {
      branding: 'Your story, collections and showroom, with a clear way to visit.',
      hospital: null,
      ecommerce: 'Collections, bridal sets and a cart, with hallmark details in view.',
      chatbot: 'Gold rate, store timings, address and showroom visits.',
      whatsapp: 'Catalogue and order chats become scored leads with follow-ups.',
    },
    erp: {
      name: 'JewelBiz',
      does: 'GST billing, HUID, karigar job work and stock across branches',
      href: '/jewelbiz/',
    },
  },
  {
    id: 'hospitals',
    label: 'Hospitals and clinics',
    brief: 'hospital or clinic',
    gets: {
      branding: null,
      hospital: 'Departments, doctors and online booking, on the web and in a patient app.',
      ecommerce: null,
      chatbot: 'Timings, departments and the questions patients ask before a visit.',
      whatsapp: 'Patient enquiries in one inbox, plus reminder broadcasts.',
    },
    erp: {
      name: 'CuraBiz',
      does: 'OPD, IPD, e-prescription, pharmacy, lab and billing on one patient record',
      href: '/curabiz/',
    },
  },
  {
    id: 'retailers',
    label: 'Retailers',
    brief: 'retail business',
    gets: {
      branding: 'Who you are, what you stock and where to find you.',
      hospital: null,
      ecommerce: 'Browse by collection, featured products and cart-ready shopping.',
      chatbot: 'Product questions, store hours and lead capture.',
      whatsapp: 'Every enquiry logged, assigned and followed up.',
    },
    erp: {
      name: 'RetailBiz',
      comingSoon: true,
      does: 'Billing, barcode stock, purchase, GST and multi-store reporting',
      href: '/retailbiz/',
    },
  },
];

export const PROCESS = [
  {
    title: 'Discover',
    body: 'We map your goals, your audience and the pages you need, in plain language.',
    result: 'You get a clear scope and timeline.',
  },
  {
    title: 'Design',
    body: 'You review layouts and flows before anything is built, until it feels like your brand.',
    result: 'You approve the design.',
  },
  {
    title: 'Build',
    body: 'We develop the site, app, chatbot or CRM and share working previews along the way.',
    result: 'You try it as it grows.',
  },
  {
    title: 'Launch and support',
    body: 'We help you go live, train your team and stay on hand afterwards.',
    result: 'Your team runs it with confidence.',
  },
];

export const INCLUDED = [
  'Discovery workshop and clear scope',
  'UI design matched to your brand',
  'Responsive website or app build',
  'Content placement and basic SEO setup',
  'Team walkthrough and training',
  'Launch support and help after go-live',
];

export const EXTRAS = [
  'JewelBiz or CuraBiz go-live',
  'Data migration',
  'Ongoing maintenance',
];

export const SERVICES_FAQ = [
  {
    question: 'Do you only work with jewellery and hospitals?',
    answer:
      'Those are our deepest industries, along with specialist retail, because we also make JewelBiz and CuraBiz, with RetailBiz coming soon. We can still build digital projects for related businesses, so tell us what you need.',
  },
  {
    question: 'Is this separate from JewelBiz and CuraBiz?',
    answer:
      'Yes. Our ERPs run your operations. The services here face your customers: websites, apps, chatbots and WhatsApp. Many clients use both.',
  },
  {
    question: 'How long does a website usually take?',
    answer:
      'A focused brand or care site is often a few weeks once content and feedback are ready. Online stores, apps and WhatsApp CRM take longer depending on scope. We give you a clear timeline after discovery.',
  },
  {
    question: 'Can we see live examples before we decide?',
    answer:
      'Yes. Use the demos on this page, then open the live hospital site and blhissaria.com. We can also walk you through a demo on a call.',
  },
  {
    question: 'Do you maintain the site after launch?',
    answer:
      'Yes. We help you go live and train your team. If you want us to stay on for updates, content changes and technical support, we do that under a simple retainer.',
  },
  {
    question: 'What’s the difference between a chatbot and Aura Connect?',
    answer:
      'A chatbot answers questions on your website. Aura Connect works on official WhatsApp, turns chats into scored leads in a CRM, and runs AI replies, follow-ups and broadcasts.',
  },
];
