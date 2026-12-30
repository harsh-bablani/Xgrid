export type SolutionId =
  | 'jewellery-billing-software'
  | 'jewellery-accounting-software'
  | 'jewellery-erp-software'
  | 'opd-management-software';

export type Solution = {
  id: SolutionId;
  /** Short link text, also used in the footer. */
  label: string;
  product: { name: string; href: string };
  seo: { title: string; description: string };
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  /** A real sequence: what happens in order. */
  flow: { title: string; steps: { title: string; body: string }[] };
  groups: { title: string; body: string; items: string[] }[];
  fit: { title: string; points: string[] };
  faq: { question: string; answer: string }[];
};

/**
 * Pages for what buyers search. Every capability here comes from the JewelBiz and CuraBiz
 * feature lists (productMatrix.ts, curaBizMatrix.ts); don't add one that isn't there.
 */
export const SOLUTIONS: Solution[] = [
  {
    id: 'jewellery-billing-software',
    label: 'Jewellery billing software',
    product: { name: 'JewelBiz', href: '/jewelbiz/' },
    seo: {
      title: 'Jewellery Billing Software in India – GST, HUID, Old Gold | JewelBiz',
      description:
        'Jewellery billing software for Indian showrooms: scan the tag, split metal, making and stone, take old gold and issue a signed GST e-invoice in one bill.',
    },
    title: 'Jewellery billing software for busy counters',
    intro:
      'Scan the tag, and JewelBiz fills in the weight, purity, making charge and today’s rate. Take old gold and split the payment in the same bill, then print a GST invoice.',
    image: '/retail jewelbiz.webp',
    imageAlt: 'Billing at a jewellery showroom counter with JewelBiz',
    flow: {
      title: 'One sale, from tag to invoice',
      steps: [
        {
          title: 'Scan the piece',
          body: 'The barcode brings up weight, purity and HUID, so nobody types a weight by hand.',
        },
        {
          title: 'Price it',
          body: 'Metal, making and stone are worked out as separate lines at your current rate.',
        },
        {
          title: 'Take old gold',
          body: 'Exchange the customer’s old metal by purity, inside the same bill.',
        },
        {
          title: 'Collect and invoice',
          body: 'Split the payment across cash, UPI, card or cheque, and issue the invoice with its IRN and QR.',
        },
      ],
    },
    groups: [
      {
        title: 'At the counter',
        body: 'Everything a salesperson needs on a crowded day.',
        items: [
          'Barcode billing',
          'Cash and credit sales',
          'UPI QR at the counter',
          'Card machine settlement',
          'Customer orders with advances',
          'Sales returns linked to the first bill',
        ],
      },
      {
        title: 'GST and hallmarking',
        body: 'Compliance is handled while you bill, not at month end.',
        items: [
          'GST on metal, making and stone',
          'e-Invoice with IRN and QR',
          'GSTR-1 and 3B ready data',
          'HUID kept with every piece',
          'Cash limit warnings',
        ],
      },
      {
        title: 'Wholesale and approval',
        body: 'The same system covers party business.',
        items: [
          'Party-wise wholesale invoices',
          'Jangad (goods on approval) with ageing',
          'Rate settlement',
          'Delivery challans',
        ],
      },
    ],
    fit: {
      title: 'A good fit if you',
      points: [
        'type weights and making charges into a general billing app',
        'keep old gold purchases in a separate book',
        'need billing to keep going when the internet drops',
        'want each salesperson’s sales on record',
      ],
    },
    faq: [
      {
        question: 'Does it work without internet?',
        answer:
          'Yes. JewelBiz can keep billing and stock moving when the connection drops. Ask us in the demo how this works for your setup, on-premise or cloud.',
      },
      {
        question: 'Can one bill include old gold exchange and new jewellery?',
        answer:
          'Yes. The old metal is valued by purity and adjusted in the same bill as the new piece, so the customer sees one final amount.',
      },
      {
        question: 'Does it create GST e-invoices?',
        answer:
          'Yes. JewelBiz creates the signed IRN and QR code at the time of billing, and prepares your data for GSTR-1 and GSTR-3B.',
      },
      {
        question: 'How much does jewellery billing software cost?',
        answer:
          'It depends on the modules you need, how many branches you have and the setup involved. Tell us about your showroom and we’ll give you a written quote. You can try it free for 14 days first.',
      },
    ],
  },
  {
    id: 'jewellery-accounting-software',
    label: 'Jewellery accounting software',
    product: { name: 'JewelBiz', href: '/jewelbiz/' },
    seo: {
      title: 'Jewellery Accounting Software – Metal & Money Ledgers | JewelBiz',
      description:
        'Jewellery accounting software that posts sales, purchase, karigar and bank entries to one set of books, with TDS, reverse charge and GSTR-1 and 3B ready data.',
    },
    title: 'Jewellery accounting software that starts at the bill',
    intro:
      'In a jewellery business the books have to agree with the bills and the metal. JewelBiz keeps sales, purchases, stock and accounts on one ledger, so your accountant isn’t entering the day’s work again at night.',
    image: '/wholesale jewelbiz.webp',
    imageAlt: 'Jewellery wholesale desk working through party accounts',
    flow: {
      title: 'How a day reaches your books',
      steps: [
        {
          title: 'The counter bills',
          body: 'Each sale, return and advance goes to the right party and ledger.',
        },
        {
          title: 'Purchases come in',
          body: 'Registered and unregistered purchases are recorded, with reverse charge and TDS where they apply.',
        },
        {
          title: 'Money is matched',
          body: 'Card batches, cheques and UPI receipts are settled against your bank ledgers.',
        },
        {
          title: 'The day is closed',
          body: 'Stock, cash and billing are reconciled, and finished periods can be locked.',
        },
      ],
    },
    groups: [
      {
        title: 'Books and year end',
        body: 'Full voucher accounting, made for the trade.',
        items: [
          'Daybook and journals',
          'Receipts and payments',
          'Interest calculation',
          'Depreciation chart',
          'Year-end closing and carry-forward',
          'Several companies and financial years',
        ],
      },
      {
        title: 'Tax',
        body: 'Fewer surprises at filing time.',
        items: [
          'GSTR-1 and 3B ready data',
          'HSN and GST rate masters',
          'TDS on purchases',
          'Reverse charge on unregistered purchases',
          'Audit trail of changes',
        ],
      },
      {
        title: 'Bank and metal',
        body: 'Money and gold, both accounted for.',
        items: [
          'Several bank accounts',
          'Cheque clearing',
          'Card charges deducted automatically',
          'Closing stock valuation',
          'MCX purchase, sale and profit',
        ],
      },
    ],
    fit: {
      title: 'A good fit if you',
      points: [
        'bill in one program and keep accounts in another',
        'find stock and books disagree at year end',
        'work out party interest or rate differences in Excel',
        'run more than one firm or branch',
      ],
    },
    faq: [
      {
        question: 'Can we move our data from the software we use now?',
        answer:
          'In most cases, yes. We bring in opening stock, party ledgers and past records before you go live. We check your current data first and tell you what can be moved.',
      },
      {
        question: 'Can my accountant export reports?',
        answer: 'Yes. Reports can be exported to Excel and PDF, and there is a custom report builder.',
      },
      {
        question: 'Does it handle girvi (gold loan) accounts?',
        answer:
          'Yes. JewelBiz has girvi (pledge) management, and it can calculate interest on credit and specialised jewellery accounts.',
      },
      {
        question: 'Can I stop staff changing old entries?',
        answer:
          'Yes. You can lock closed periods, limit which screens each person can open, and see a trail of important changes.',
      },
    ],
  },
  {
    id: 'jewellery-erp-software',
    label: 'Jewellery ERP software',
    product: { name: 'JewelBiz', href: '/jewelbiz/' },
    seo: {
      title: 'Jewellery ERP Software for Showrooms & Karigar Work | SlateBiz',
      description:
        'Jewellery ERP software connecting purchase, karigar job work, stock, branches, billing and accounts, so every gram is accounted for. Book a free demo.',
    },
    title: 'Jewellery ERP software that follows every gram',
    intro:
      'An ERP earns its place when a jeweller has more than a counter to run: a workshop, a wholesale desk, a second branch. JewelBiz connects them, so metal can be traced from purchase to the finished piece.',
    image: '/manufacturing jewelbiz.webp',
    imageAlt: 'Karigar working on jewellery at a bench',
    flow: {
      title: 'Where the metal goes',
      steps: [
        {
          title: 'Purchase',
          body: 'Metal comes in piece by piece, not just as a total weight.',
        },
        {
          title: 'Issue to a karigar',
          body: 'Gold, silver and stones are issued against a job, in the karigar’s name.',
        },
        {
          title: 'Receive the work',
          body: 'Finished pieces come back with loss and wastage worked out for you.',
        },
        {
          title: 'Tag, move and sell',
          body: 'Pieces are tagged, sent to a branch and billed from the same stock.',
        },
      ],
    },
    groups: [
      {
        title: 'Workshop',
        body: 'Know what each karigar holds and what each job costs.',
        items: [
          'Karigar issue and receipt',
          'Work in progress by stage',
          'Wastage and loss',
          'Cost of each job',
          'Melting, casting and setting records',
        ],
      },
      {
        title: 'Stock and branches',
        body: 'One view of what you own and where it is.',
        items: [
          'Live stock by weight and purity',
          'Stock across branches',
          'Diamond 4C details',
          'Stone certificates',
          'Daily stock summary',
        ],
      },
      {
        title: 'Owner’s control',
        body: 'The answers you would otherwise phone someone for.',
        items: [
          'Sales, stock and karigar reports',
          'Access by role',
          'Gold saving schemes',
          'Girvi (pledge) register',
          'On-premise or cloud',
        ],
      },
    ],
    fit: {
      title: 'A good fit if you',
      points: [
        'make jewellery as well as sell it',
        'have more than one branch or company',
        'settle karigar balances from a notebook',
        'have outgrown a billing-only program',
      ],
    },
    faq: [
      {
        question: 'What is the difference between jewellery ERP and billing software?',
        answer:
          'Billing software covers the counter. An ERP also covers purchase, karigar work, stock, branches and accounts, and keeps them in agreement. If you only sell from one counter, billing may be enough to start with.',
      },
      {
        question: 'How long does it take to go live?',
        answer:
          'Most teams go live within about 24 hours once opening stock and ledgers are moved in and staff are trained. How long that preparation takes depends on the size and state of your data.',
      },
      {
        question: 'Is it cloud or on-premise?',
        answer: 'Either. We go through both with you and confirm the choice in writing before any work begins.',
      },
      {
        question: 'Will you train our staff?',
        answer:
          'Yes. Counter staff, accountants and managers are each trained on the parts they use, and you have a named person for support afterwards.',
      },
    ],
  },
  {
    id: 'opd-management-software',
    label: 'OPD management software',
    product: { name: 'CuraBiz', href: '/curabiz/' },
    seo: {
      title: 'OPD Management Software for Clinics & Hospitals | CuraBiz',
      description:
        'OPD management software for Indian clinics and hospitals: tokens, doctor slots, e-prescriptions, pharmacy, lab and billing on one patient record.',
    },
    title: 'OPD management software for a calmer front desk',
    intro:
      'CuraBiz gives each patient a token, each doctor their own queue and reception one screen to see it all. The prescription goes straight to the pharmacy and the charges go straight to the bill.',
    image: '/curabiz-home-section.webp',
    imageAlt: 'Doctor and nurse using CuraBiz at a hospital desk',
    flow: {
      title: 'A visit, from door to pharmacy',
      steps: [
        {
          title: 'Register',
          body: 'Find the patient’s file or create a new one with its own hospital ID.',
        },
        {
          title: 'Give a token',
          body: 'Book a slot or a walk-in token, and take the consultation fee on the same screen.',
        },
        {
          title: 'See the doctor',
          body: 'History, notes and the e-prescription are saved in the patient’s record.',
        },
        {
          title: 'Pharmacy, lab and bill',
          body: 'The prescription appears at the pharmacy, lab orders are sent, and the charges are already on the bill.',
        },
      ],
    },
    groups: [
      {
        title: 'Reception',
        body: 'Shorter queues and fewer phone calls.',
        items: [
          'Tokens for walk-ins',
          'Doctor slots, booked online or at the desk',
          'Consultation fees',
          'SMS and WhatsApp reminders',
          'A separate queue for each doctor',
        ],
      },
      {
        title: 'Doctor',
        body: 'Less typing, more of the history in view.',
        items: [
          'Visit notes and past history',
          'e-Prescription with favourite drugs',
          'Copy the previous prescription',
          'Lab panels and reports',
          'Growth charts and vaccine schedule',
        ],
      },
      {
        title: 'When you need more',
        body: 'The same patient record carries on.',
        items: [
          'Pharmacy stock, batch and expiry',
          'IPD admission and beds',
          'Discharge summaries',
          'Panchkarma scheduling',
          'On-premise, cloud or hybrid',
        ],
      },
    ],
    fit: {
      title: 'A good fit for',
      points: [
        'single-doctor clinics and polyclinics',
        'nursing homes and multi-specialty hospitals',
        'children’s clinics',
        'Ayurveda and Panchkarma centres',
      ],
    },
    faq: [
      {
        question: 'Can a small clinic use only the OPD part?',
        answer:
          'Tell us which parts you need and we’ll scope it around them. IPD, pharmacy and lab can wait until you want them.',
      },
      {
        question: 'Does it work for several doctors in one clinic?',
        answer:
          'Yes. Each doctor works through their own queue, while reception sees every doctor on a single screen.',
      },
      {
        question: 'Can patients get reminders on WhatsApp?',
        answer: 'Yes. Appointment reminders can go out by SMS and WhatsApp, based on what each patient has agreed to.',
      },
      {
        question: 'Can we see it before we decide?',
        answer: 'Yes. Book a free demo and we’ll take you through a full visit, from registration to the bill.',
      },
    ],
  },
];

export const solutionById = (id: string): Solution | undefined => SOLUTIONS.find((s) => s.id === id);
