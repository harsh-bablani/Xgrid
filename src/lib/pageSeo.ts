import { SITE_URL } from './seo';
import { JEWELBIZ_FAQ } from '../data/jewelbizFaq';
import { SLATEBIZ_HOME_FAQ } from '../data/slatebizHomeFaq';
import { SOLUTIONS, solutionById } from '../data/solutions';
import { PRODUCT_DOMAINS, productSite, type ProductSite } from './site';

export type PageSeoConfig = {
  title: string;
  description: string;
  image?: string;
  noIndex?: boolean;
};

const COMPANY = {
  name: 'SlateBiz Softwares',
  email: 'info@slatebiz.com',
  phone: '+91-9257373668',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'DH-079, 1st Floor, Ansal Sushant City-1, Kalwar Road',
    addressLocality: 'Jaipur',
    addressRegion: 'Rajasthan',
    postalCode: '303706',
    addressCountry: 'IN',
  },
};

const PRODUCT_INFO: Record<
  ProductSite,
  { name: string; category: string; description: string; logo: string; image: string }
> = {
  jewelbiz: {
    name: 'JewelBiz',
    category: 'Jewellery ERP and billing software',
    description:
      'Jewellery ERP and billing software for retail, wholesale and manufacturing jewellers in India — GST billing, HUID, karigar job work, stock and multi-branch control.',
    logo: '/jewelbiz-logo.png',
    image: '/jewelbiz-hero-bg-v2.webp',
  },
  curabiz: {
    name: 'CuraBiz',
    category: 'Hospital management software (HIMS)',
    description:
      'Hospital management software connecting OPD, IPD, e-prescription, pharmacy, lab and billing on a single patient record for Indian clinics, nursing homes and hospitals.',
    logo: '/curabiz-logo.png',
    image: '/curabiz-hero-wide.webp',
  },
};

const PRODUCT_PAGE_SEO: Record<ProductSite, PageSeoConfig> = {
  jewelbiz: {
    title: 'Jewellery Software in India | Jewellery ERP & Billing – JewelBiz',
    description:
      'Jewellery software in India for retail, wholesale and manufacturing — GST billing, HUID, karigar job work, stock and multi-branch. JewelBiz by SlateBiz.',
    image: PRODUCT_INFO.jewelbiz.image,
  },
  curabiz: {
    title: 'Hospital Management Software | HIMS for Clinics & Hospitals – CuraBiz',
    description:
      'CuraBiz HIMS connects OPD, IPD, e-prescription, pharmacy, lab and billing on one patient record for clinics, nursing homes and hospitals. By SlateBiz, India.',
    image: PRODUCT_INFO.curabiz.image,
  },
};

const PAGE_SEO: Record<string, PageSeoConfig> = {
  '/': {
    title: 'ERP Software Company in India | SlateBiz Softwares',
    description:
      'ERP software company in India building JewelBiz jewellery software and CuraBiz hospital management software. Book a free demo or 14-day trial.',
  },
  '/products': {
    title: 'ERP Products – Jewellery & Hospital Software | SlateBiz',
    description:
      'Compare SlateBiz ERP products: JewelBiz for jewellers and CuraBiz for hospitals and clinics, plus custom ERP for your workflows. RetailBiz is coming soon.',
  },
  '/services': {
    title: 'Websites, Apps, Chatbots & WhatsApp Automation | SlateBiz Services',
    description:
      'SlateBiz builds hospital websites and apps, ecommerce and branding sites, chatbots, Aura Connect WhatsApp automation, plus ERP implementation in India.',
  },
  '/about-us/': {
    title: 'About Us | ERP Software Company in India – SlateBiz Softwares',
    description:
      'About SlateBiz Softwares — an ERP software company in India building JewelBiz for jewellers and CuraBiz for hospitals and clinics across the country.',
  },
  '/contact/': {
    title: 'Contact SlateBiz – Book a Free ERP Demo | India',
    description:
      'Talk to SlateBiz about JewelBiz or CuraBiz. Book a free demo or 14-day trial. Call +91 92573 73668 or email info@slatebiz.com.',
  },
  '/retailbiz/': {
    title: 'RetailBiz – Retail ERP, Coming Soon | SlateBiz',
    description:
      'RetailBiz, a retail ERP for specialised retailers, is coming soon from SlateBiz: billing, barcode stock, purchase, GST and multi-store reporting.',
    noIndex: true,
  },
  '/blogs/': {
    title: 'Blog – Jewellery, Hospital & Retail ERP Guides | SlateBiz',
    description:
      'Practical guides on jewellery billing, GST, HUID, hospital management and retail operations from the SlateBiz team.',
  },
  '/terms-of-use': {
    title: 'Terms of Use | SlateBiz Softwares',
    description: 'Terms of use for SlateBiz Softwares software, licences and services.',
  },
  '/privacy-policy/': {
    title: 'Privacy Policy | SlateBiz Softwares',
    description: 'How SlateBiz Softwares collects, uses, protects and retains your information.',
  },
  '/careers': {
    title: 'Careers at SlateBiz – Jobs in India & Remote',
    description:
      'Join SlateBiz to build ERP software India’s businesses run on. Open roles in engineering, marketing, creative and business development — freshers welcome.',
  },
  '/faq': {
    title: 'FAQ – SlateBiz ERP Software',
    description: 'Answers to common questions about SlateBiz ERP software, pricing, deployment, training and support.',
  },
};

for (const solution of SOLUTIONS) PAGE_SEO[`/${solution.id}`] = solution.seo;

const PRODUCT_PATHS: Record<string, ProductSite> = {
  '/jewelbiz/': 'jewelbiz',
  '/curabiz/': 'curabiz',
};

function normalizePath(pathname: string): string {
  if (pathname === '/') return '/';
  const withSlash = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (PRODUCT_PATHS[withSlash] || PAGE_SEO[withSlash]) return withSlash;
  const without = pathname.replace(/\/+$/, '');
  return PAGE_SEO[without] ? without : pathname;
}

/** Which product (if any) a path represents on the current domain. */
function productForPath(path: string): ProductSite | null {
  if (path === '/' && productSite) return productSite;
  return PRODUCT_PATHS[path] ?? null;
}

/**
 * Canonical URL rules: product pages live at the root of their own domain;
 * every other page belongs to slatebiz.com, whichever domain it is opened on.
 */
export function canonicalFor(pathname: string): string {
  const path = normalizePath(pathname);
  const product = productForPath(path);
  if (product) return `${PRODUCT_DOMAINS[product]}/`;
  return `${SITE_URL}${path}`;
}

export function seoForPath(pathname: string): PageSeoConfig | null {
  const path = normalizePath(pathname);
  const product = productForPath(path);
  if (product) return PRODUCT_PAGE_SEO[product];
  return PAGE_SEO[path] ?? null;
}

export function absoluteFor(pathname: string, asset: string): string {
  if (/^https?:\/\//i.test(asset)) return asset;
  const origin = new URL(canonicalFor(pathname)).origin;
  return `${origin}${asset.startsWith('/') ? '' : '/'}${asset}`;
}

const AREA_SERVED = [
  { '@type': 'Country', name: 'India' },
];

const COMPANY_DESCRIPTION =
  'ERP software company in India building industry-specific ERP for jewellers, hospitals and specialist retailers across the country.';

function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: COMPANY.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.webp`,
    email: COMPANY.email,
    telephone: COMPANY.phone,
    address: COMPANY.address,
    description: COMPANY_DESCRIPTION,
    brand: (Object.keys(PRODUCT_INFO) as ProductSite[]).map((key) => ({
      '@type': 'Brand',
      name: PRODUCT_INFO[key].name,
      url: `${PRODUCT_DOMAINS[key]}/`,
    })),
    sameAs: [
      ...Object.values(PRODUCT_DOMAINS).map((url) => `${url}/`),
      'https://www.linkedin.com/company/slatebiz/',
    ],
  };
}

function localBusinessNode(opts: {
  id: string;
  name: string;
  url: string;
  image: string;
  description?: string;
}) {
  return {
    '@type': 'LocalBusiness',
    '@id': opts.id,
    name: opts.name,
    url: opts.url,
    image: opts.image,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    address: COMPANY.address,
    description: opts.description ?? COMPANY_DESCRIPTION,
    areaServed: AREA_SERVED,
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
  };
}

export function jsonLdForPath(pathname: string): Record<string, unknown> | null {
  const path = normalizePath(pathname);
  const product = productForPath(path);

  if (product) {
    const info = PRODUCT_INFO[product];
    const url = `${PRODUCT_DOMAINS[product]}/`;
    return {
      '@context': 'https://schema.org',
      '@graph': [
        organizationNode(),
        localBusinessNode({
          id: `${url}#localbusiness`,
          name: `${info.name} by ${COMPANY.name}`,
          url,
          image: `${PRODUCT_DOMAINS[product]}${info.image}`,
        }),
        {
          '@type': 'SoftwareApplication',
          '@id': `${url}#software`,
          name: info.name,
          url,
          applicationCategory: 'BusinessApplication',
          applicationSubCategory: info.category,
          operatingSystem: 'Windows, Android, iOS, Web',
          description: info.description,
          image: `${PRODUCT_DOMAINS[product]}${info.image}`,
          brand: { '@type': 'Brand', name: info.name, logo: `${PRODUCT_DOMAINS[product]}${info.logo}` },
          publisher: { '@id': `${SITE_URL}/#organization` },
          areaServed: AREA_SERVED,
          offers: {
            '@type': 'Offer',
            description: '14-day free trial',
            price: '0',
            priceCurrency: 'INR',
          },
        },
        {
          '@type': 'WebSite',
          '@id': `${url}#website`,
          name: info.name,
          url,
          inLanguage: 'en-IN',
          publisher: { '@id': `${SITE_URL}/#organization` },
        },
        ...(product === 'jewelbiz'
          ? [
              {
                '@type': 'FAQPage',
                '@id': `${url}#faq`,
                mainEntity: JEWELBIZ_FAQ.map((item) => ({
                  '@type': 'Question',
                  name: item.question,
                  acceptedAnswer: { '@type': 'Answer', text: item.answer },
                })),
              },
            ]
          : []),
      ],
    };
  }

  const solution = solutionById(path.slice(1));
  if (solution) {
    const url = `${SITE_URL}/${solution.id}`;
    return {
      '@context': 'https://schema.org',
      '@graph': [
        organizationNode(),
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Products', item: `${SITE_URL}/products` },
            { '@type': 'ListItem', position: 2, name: solution.label, item: url },
          ],
        },
        {
          '@type': 'FAQPage',
          '@id': `${url}#faq`,
          mainEntity: solution.faq.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        },
      ],
    };
  }

  if (path === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        organizationNode(),
        localBusinessNode({
          id: `${SITE_URL}/#localbusiness`,
          name: COMPANY.name,
          url: `${SITE_URL}/`,
          image: `${SITE_URL}/logo.webp`,
        }),
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          name: COMPANY.name,
          url: `${SITE_URL}/`,
          inLanguage: 'en-IN',
          publisher: { '@id': `${SITE_URL}/#organization` },
        },
        {
          '@type': 'FAQPage',
          '@id': `${SITE_URL}/#faq`,
          mainEntity: SLATEBIZ_HOME_FAQ.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        },
      ],
    };
  }

  return null;
}
