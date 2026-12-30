import { SERVICES } from '../../data/services';
import HeroScreen from './HeroScreens';

export default function ServicesHero() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-9 pt-9 sm:px-6 lg:px-8 lg:pt-10">
        <div className="flex flex-col gap-x-12 gap-y-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-serif text-[clamp(1.75rem,2.9vw,2.35rem)] font-normal leading-[1.2] tracking-[-0.01em] text-[#0B1C2C]">
              Everything your customers see and use
            </h1>
            <p className="mt-2.5 max-w-[38rem] text-[15px] leading-[1.65] text-slate-600">
              Five services for jewellers, hospitals and retailers, from one team.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-2 lg:flex-row-reverse">
            <a
              href="#brief"
              className="inline-flex min-h-[44px] items-center rounded-lg bg-[#FF641F] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#E55A18] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C69B6]"
            >
              Plan my project
            </a>
            <a
              href="#industries"
              className="inline-flex min-h-[44px] items-center text-[14px] font-semibold text-[#0C69B6] underline-offset-4 hover:underline"
            >
              See what suits my business
            </a>
          </div>
        </div>

        <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-5">
          {SERVICES.map((service) => (
            <li key={service.id} className="group/item last:col-span-2 lg:last:col-span-1">
              <a
                href={`#${service.id}`}
                className="group block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0C69B6] group-last/item:grid group-last/item:grid-cols-2 group-last/item:items-center group-last/item:gap-x-4 sm:group-last/item:gap-x-5 lg:group-last/item:block"
              >
                <div
                  aria-hidden
                  className="aspect-[3/4] overflow-hidden rounded-xl shadow-[0_0_0_1px_rgba(11,28,44,0.1),0_10px_24px_-14px_rgba(11,28,44,0.35)]"
                >
                  <HeroScreen id={service.id} />
                </div>
                <div className="mt-3.5 group-last/item:mt-0 lg:group-last/item:mt-3.5">
                  <h2 className="font-sans text-[15.5px] font-semibold lg:text-[15px] leading-snug text-[#0B1C2C] underline-offset-4 transition-colors group-hover:text-[#0C69B6] group-hover:underline">
                    {service.short}
                  </h2>
                  <p className="mt-1 text-[13.5px] leading-[1.55] text-slate-600">{service.line}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-7 border-t border-slate-200 pt-4 text-[13.5px] leading-[1.6] text-slate-600">
          We also set up JewelBiz and CuraBiz for you, with data migration, staff training and ongoing
          maintenance. RetailBiz is coming soon.
        </p>
      </div>
    </section>
  );
}
