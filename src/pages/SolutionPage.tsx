import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { SOLUTIONS, type Solution } from '../data/solutions';
import { asset } from '../lib/asset';

const wrap = 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8';
const heading =
  'font-serif text-[clamp(1.5rem,2.4vw,1.95rem)] font-normal leading-[1.25] tracking-[-0.01em] text-[#0B1C2C]';
const focus =
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#0C69B6]';
const demo = `inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#FF641F] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#E55A18] ${focus}`;
const textLink = `inline-flex min-h-[44px] items-center text-[14px] font-semibold text-[#0C69B6] underline-offset-4 hover:underline ${focus}`;

export default function SolutionPage({ solution }: { solution: Solution }) {
  const { product, flow, groups, fit, faq } = solution;
  const related = SOLUTIONS.filter((s) => s.id !== solution.id);

  return (
    <div className="w-full bg-white">
      <section className={`${wrap} grid items-center gap-8 py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:py-14`}>
        <div>
          <h1 className="font-serif text-[clamp(1.75rem,2.9vw,2.35rem)] font-normal leading-[1.2] tracking-[-0.01em] text-[#0B1C2C]">
            {solution.title}
          </h1>
          <p className="mt-4 max-w-[36rem] text-[15.5px] leading-[1.7] text-slate-600">{solution.intro}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/contact/" className={demo}>
              Book a free demo
            </Link>
            <Link to={product.href} className={textLink}>
              See all of {product.name}
            </Link>
          </div>
        </div>
        <img
          src={asset(solution.image)}
          alt={solution.imageAlt}
          width={974}
          height={740}
          decoding="async"
          className="aspect-[4/3] w-full rounded-xl object-cover"
        />
      </section>

      <section className="bg-[#F5F9FD]">
        <div className={`${wrap} py-12 lg:py-16`}>
          <h2 className={heading}>{flow.title}</h2>
          <ol className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {flow.steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-[#0C69B6] pt-4">
                <h3 className="font-sans text-[15.5px] font-semibold leading-snug text-[#0B1C2C]">
                  {i + 1}. {step.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.65] text-slate-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} py-12 lg:py-16`}>
        <h2 className={heading}>What {product.name} takes care of</h2>
        <div className="mt-3 divide-y divide-slate-200">
          {groups.map((group) => (
            <div key={group.title} className="grid gap-x-12 gap-y-4 py-7 md:grid-cols-[1fr_2fr]">
              <div>
                <h3 className="font-sans text-[16px] font-semibold text-[#0B1C2C]">{group.title}</h3>
                <p className="mt-1 text-[14.5px] leading-[1.6] text-slate-600">{group.body}</p>
              </div>
              <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[14.5px] leading-[1.5] text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0C69B6]" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#0B1C2C]">
        <div className={`${wrap} grid gap-8 py-12 md:grid-cols-[1fr_1.4fr] md:gap-14`}>
          <h2 className={`${heading} !text-white`}>{fit.title}</h2>
          <div>
            <ul className="space-y-3">
              {fit.points.map((point) => (
                <li key={point} className="flex gap-3 text-[15.5px] leading-[1.6] text-white">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#FF8A54]" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
            <Link to="/contact/" className={`${demo} mt-8 focus-visible:!outline-white`}>
              Show me on my own data
            </Link>
          </div>
        </div>
      </section>

      <section className={`${wrap} grid gap-x-14 gap-y-6 py-12 md:grid-cols-[1fr_2fr] lg:py-16`}>
        <h2 className={heading}>Common questions</h2>
        <dl className="divide-y divide-slate-200">
          {faq.map((item) => (
            <div key={item.question} className="py-5 first:pt-0">
              <dt className="text-[15.5px] font-semibold leading-snug text-[#0B1C2C]">{item.question}</dt>
              <dd className="mt-2 max-w-[65ch] text-[14.5px] leading-[1.7] text-slate-600">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <nav aria-label="Related software" className="border-t border-slate-200">
        <div className={`${wrap} flex flex-col gap-x-8 gap-y-1 py-7 sm:flex-row sm:flex-wrap sm:items-center`}>
          <p className="text-[14px] text-slate-600">You may also want</p>
          {related.map((item) => (
            <Link key={item.id} to={`/${item.id}`} className={textLink}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
