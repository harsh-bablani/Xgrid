import { useState } from 'react';
import { Link } from 'react-router-dom';
import { INDUSTRIES, SERVICES } from '../../data/services';

/** A cutaway of the business: what customers see on top, the ERP that runs it underneath. */
export default function IndustryPlan() {
  const [active, setActive] = useState(0);
  const industry = INDUSTRIES[active];

  return (
    <section id="industries" className="scroll-mt-[var(--site-header-height)] bg-white py-14 sm:py-[4.5rem]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="font-serif text-[clamp(1.5rem,2.4vw,1.95rem)] font-normal leading-[1.25] tracking-[-0.01em] text-[#0B1C2C]">
            See what we’d build for your business
          </h2>
          <div role="group" aria-label="Your industry" className="flex flex-wrap gap-2">
            {INDUSTRIES.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={`min-h-[44px] rounded-lg px-4 text-[14px] font-semibold transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#0C69B6] ${
                  i === active
                    ? 'bg-[#0C69B6] text-white'
                    : 'bg-[#E8F2FB] text-[#0B1C2C] hover:bg-[#D3E6F7]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8" aria-live="polite">
          <ul className="grid gap-1.5 lg:grid-cols-5">
            {SERVICES.map((service) => {
              const gets = industry.gets[service.id];
              return (
                <li
                  key={service.id}
                  className={`flex flex-col p-5 transition-colors duration-300 first:rounded-t-xl lg:min-h-[200px] lg:first:rounded-tr-none lg:last:rounded-tr-xl ${
                    gets ? 'bg-[#EFF6FC]' : 'bg-slate-50'
                  }`}
                >
                  <h3
                    className={`font-sans text-[15.5px] font-semibold leading-snug ${
                      gets ? 'text-[#0B1C2C]' : 'text-slate-500'
                    }`}
                  >
                    They {service.action}
                  </h3>
                  <p
                    className={`mt-2 text-[14px] leading-[1.6] ${
                      gets ? 'text-slate-700' : 'text-slate-500'
                    }`}
                  >
                    {gets ?? `Most ${industry.label.toLowerCase()} don’t need this one.`}
                  </p>
                  {gets ? (
                    <a
                      href={`#${service.id}`}
                      className="mt-4 self-start text-[13.5px] font-semibold text-[#0C69B6] underline underline-offset-4 hover:decoration-2 lg:mt-auto lg:pt-4"
                    >
                      {service.name}
                    </a>
                  ) : null}
                </li>
              );
            })}
          </ul>
          <div className="mt-1.5 flex flex-col gap-5 rounded-b-xl bg-[#0B1C2C] p-5 text-white sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div>
              <p className="text-[16px] font-semibold leading-snug">
                {industry.erp.comingSoon
                  ? `${industry.erp.name} is coming soon`
                  : `Underneath, ${industry.erp.name} runs the business`}
              </p>
              <p className="mt-1.5 max-w-[62ch] text-[14px] leading-[1.6] text-slate-200">
                {industry.erp.comingSoon
                  ? `We’re building it to run the business underneath: ${industry.erp.does[0].toLowerCase()}${industry.erp.does.slice(1)}.`
                  : `${industry.erp.does}. We handle the setup, data migration, training and support.`}
              </p>
            </div>
            <Link
              to={industry.erp.href}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center self-start rounded-lg px-5 text-[14px] font-semibold ring-1 ring-inset ring-white/50 transition-colors hover:bg-white/10 lg:self-auto"
            >
              See {industry.erp.name}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
