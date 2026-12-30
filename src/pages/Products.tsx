import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { SOLUTIONS } from '../data/solutions';
import { asset } from '../lib/asset';

type Product = {
  name: string;
  kind: string;
  audience: string;
  summary: string;
  runs: string[];
  image: string;
  imageAlt: string;
  href: string;
};

const PRODUCTS: Product[] = [
  {
    name: 'JewelBiz',
    kind: 'Jewellery ERP and billing',
    audience: 'For retail, wholesale and manufacturing jewellers',
    summary:
      'The retail counter, the wholesale desk and the karigar workshop on a single ledger, from metal purchase to a signed GST invoice.',
    runs: [
      'GST billing, with GSTR-1 and 3B ready',
      'HUID and BIS compliance',
      'Karigar job work tracking',
      'Live MCX gold rates',
      'Old gold exchange',
      'Ohm and pawn register',
      'Stock across branches',
      'On-premise or cloud',
    ],
    image: '/jewelbiz-home-section.webp',
    imageAlt: 'Jeweller using JewelBiz at a showroom counter',
    href: '/jewelbiz/',
  },
  {
    name: 'CuraBiz',
    kind: 'Hospital management software',
    audience: 'For clinics, nursing homes and hospitals, including Ayurveda practices',
    summary:
      'Every visit, prescription and bill on one patient record, shared by reception, doctors, pharmacy and lab.',
    runs: [
      'OPD and IPD',
      'e-Prescription',
      'Pharmacy',
      'Lab',
      'Billing',
      'Panchkarma scheduling',
      'WhatsApp messages to patients',
    ],
    image: '/curabiz-home-section.webp',
    imageAlt: 'Doctor and nurse looking at CuraBiz on a reception desk',
    href: '/curabiz/',
  },
];

const INCLUDED = [
  {
    title: 'Data migration',
    body: 'Opening stock, party ledgers and past records are moved in before you go live.',
  },
  {
    title: 'Staff training',
    body: 'Counter staff, accountants and managers each learn the parts they use.',
  },
  {
    title: 'Support from a named person',
    body: 'Reach us by phone, email or WhatsApp.',
  },
];

const heading =
  'font-serif text-[clamp(1.5rem,2.4vw,1.95rem)] font-normal leading-[1.25] tracking-[-0.01em] text-[#0B1C2C]';
const focus =
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#0C69B6]';
const primary = `inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0C69B6] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#095390] ${focus}`;
const secondary = `inline-flex min-h-[44px] items-center text-[14px] font-semibold text-[#0C69B6] underline-offset-4 hover:underline ${focus}`;

export default function Products() {
  return (
    <div className="w-full bg-white">
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 lg:px-8 lg:pb-12 lg:pt-14">
        <h1 className="font-serif text-[clamp(1.75rem,2.9vw,2.35rem)] font-normal leading-[1.2] tracking-[-0.01em] text-[#0B1C2C]">
          Software made for the way your trade works
        </h1>
        <p className="mt-3 max-w-[40rem] text-[15px] leading-[1.7] text-slate-600">
          JewelBiz runs jewellery businesses and CuraBiz runs hospitals and clinics. RetailBiz is on
          its way, and we build custom ERP when neither fits.
        </p>
      </section>

      {PRODUCTS.map((product, i) => (
        <section key={product.name} className={i % 2 ? 'bg-white' : 'bg-[#F5F9FD]'}>
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-16">
            <img
              src={asset(product.image)}
              alt={product.imageAlt}
              width={974}
              height={740}
              decoding="async"
              className={`aspect-[4/3] w-full rounded-xl object-cover ${i % 2 ? 'lg:order-2' : ''}`}
            />
            <div>
              <h2 className={heading}>{product.name}</h2>
              <p className="mt-1 text-[15px] font-semibold text-[#0C69B6]">{product.kind}</p>
              <p className="mt-4 text-[15px] leading-[1.7] text-slate-600">{product.summary}</p>
              <p className="mt-3 text-[14.5px] font-medium leading-[1.6] text-[#0B1C2C]">
                {product.audience}
              </p>
              <ul className="mt-5 grid gap-x-6 gap-y-2.5 border-t border-slate-200 pt-5 sm:grid-cols-2">
                {product.runs.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[14px] leading-[1.5] text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0C69B6]" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link to={product.href} className={primary}>
                  See {product.name}
                </Link>
                <Link to="/contact/" className={secondary}>
                  Book a demo
                </Link>
              </div>
              <p className="mt-5 text-[14px] leading-[1.7] text-slate-600">
                Read more about{' '}
                {SOLUTIONS.filter((s) => s.product.name === product.name).map((s, n, all) => (
                  <span key={s.id}>
                    {n === 0 ? '' : n === all.length - 1 ? ' and ' : ', '}
                    <Link to={`/${s.id}`} className="font-medium text-[#0C69B6] underline underline-offset-4">
                      {s.label.replace(/^J/, 'j')}
                    </Link>
                  </span>
                ))}
                .
              </p>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-[#F5F9FD]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:gap-0 lg:px-8 lg:py-16">
          <div className="flex flex-col items-start md:pr-10 lg:pr-14">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h2 className={heading}>RetailBiz</h2>
              <span className="rounded-md bg-[#FFE9DF] px-2.5 py-1 text-[12.5px] font-semibold text-[#9A3412]">
                Coming soon
              </span>
            </div>
            <p className="mb-6 mt-3 text-[15px] leading-[1.7] text-slate-600">
              An ERP for specialist retailers: billing, barcode stock, purchase, GST and multi-store
              reporting. It isn’t available yet. Leave your details and we’ll tell you when it is.
            </p>
            <Link to="/contact/" className={`${secondary} mt-auto`}>
              Tell me when it launches
            </Link>
          </div>
          <div className="flex flex-col items-start border-t border-slate-300 pt-10 md:border-l md:border-t-0 md:pl-10 md:pt-0 lg:pl-14">
            <h2 className={heading}>Custom ERP</h2>
            <p className="mb-6 mt-3 text-[15px] leading-[1.7] text-slate-600">
              If your business doesn’t fit a ready product, we build the system around how you already
              work. Tell us what you run today and where it slows you down.
            </p>
            <Link to="/contact/" className={`${secondary} mt-auto`}>
              Talk about a custom system
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h2 className={heading}>What comes with JewelBiz and CuraBiz</h2>
        <dl className="mt-7 grid gap-x-10 gap-y-6 md:grid-cols-3">
          {INCLUDED.map((item) => (
            <div key={item.title} className="border-t border-slate-300 pt-4">
              <dt className="text-[15.5px] font-semibold text-[#0B1C2C]">{item.title}</dt>
              <dd className="mt-1.5 text-[14.5px] leading-[1.65] text-slate-600">{item.body}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 flex flex-col gap-5 rounded-xl bg-[#0B1C2C] p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[46ch] text-[16px] leading-[1.6] text-white">
            Not sure which one you need? Tell us about your business and we’ll show you the right
            product in a free demo.
          </p>
          <Link
            to="/contact/"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center self-start rounded-lg bg-[#FF641F] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#E55A18] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white md:self-auto"
          >
            Book a free demo
          </Link>
        </div>
      </section>
    </div>
  );
}
