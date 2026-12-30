import type { Brand } from '../types/blog';

export type ArticleSoftware = {
  title: string;
  body: string;
  linkText: string;
  href: string;
  more: { linkText: string; href: string };
};

const JEWELBIZ = { linkText: 'See all of JewelBiz', href: 'https://www.jewelbiz.in/' };

const BILLING: ArticleSoftware = {
  title: 'Jewellery billing software',
  body: 'JewelBiz puts metal, making charges and GST on separate lines of every bill, and takes old gold in the same invoice.',
  linkText: 'See how billing works',
  href: '/jewellery-billing-software',
  more: JEWELBIZ,
};

const ACCOUNTING: ArticleSoftware = {
  title: 'Jewellery accounting software',
  body: 'JewelBiz keeps sales, purchases, bank entries and stock on one ledger, with GSTR-1 and 3B ready data.',
  linkText: 'See how accounting works',
  href: '/jewellery-accounting-software',
  more: JEWELBIZ,
};

const JEWELLERY_ERP: ArticleSoftware = {
  title: 'Jewellery ERP software',
  body: 'JewelBiz connects purchase, karigar work, stock, branches and billing, so you can trace every gram.',
  linkText: 'See how the ERP works',
  href: '/jewellery-erp-software',
  more: JEWELBIZ,
};

const OPD: ArticleSoftware = {
  title: 'OPD management software',
  body: 'CuraBiz handles tokens, doctor queues, e-prescriptions and billing on one patient record.',
  linkText: 'See how OPD works',
  href: '/opd-management-software',
  more: { linkText: 'See all of CuraBiz', href: 'https://www.curabiz.in/' },
};

const HOSPITAL: ArticleSoftware = {
  title: 'Hospital management software',
  body: 'CuraBiz connects OPD, IPD, pharmacy, lab and billing, so each department works from the same patient record.',
  linkText: 'See CuraBiz for hospitals',
  href: 'https://www.curabiz.in/',
  more: { linkText: 'OPD management software', href: '/opd-management-software' },
};

/** The software that fits an article's topic, or null for brands with nothing to link to yet. */
export function softwareForArticle(brand: Brand, slug: string): ArticleSoftware | null {
  if (brand === 'jewelbiz') {
    if (/accounting|banking|taxation|^purchase/.test(slug)) return ACCOUNTING;
    if (/billing|gst|making-charges|sales-pos|barcode|customer-service|gold-scheme/.test(slug)) {
      // "ERP software: beyond billing" is about the ERP, not the counter.
      return /^jewellery-erp/.test(slug) ? JEWELLERY_ERP : BILLING;
    }
    return JEWELLERY_ERP;
  }
  if (brand === 'curabiz') {
    return /opd|prescription|appointment|clinic|queue/.test(slug) ? OPD : HOSPITAL;
  }
  return null;
}

/** Places the software box before the first section heading a third of the way into the article. */
export function insertSoftwareBox(html: string, software: ArticleSoftware): string {
  const box =
    `<aside class="article-software" aria-label="${software.title}">` +
    `<p class="article-software-title">${software.title}</p>` +
    `<p>${software.body}</p>` +
    `<p class="article-software-links"><a class="article-software-main" href="${software.href}">${software.linkText}</a>` +
    `<a href="${software.more.href}">${software.more.linkText}</a></p></aside>`;

  const headings = [...html.matchAll(/<h2[\s>]/gi)]
    .map((match) => match.index ?? 0)
    .filter((at) => !/<nav[^>]*>\s*$/i.test(html.slice(Math.max(0, at - 200), at)));
  const at = headings.find((index) => index >= html.length * 0.3);
  return at === undefined ? html + box : html.slice(0, at) + box + html.slice(at);
}
