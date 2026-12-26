import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { EXTRAS, INCLUDED, INDUSTRIES, SERVICES } from '../../data/services';

const WHATSAPP = 'https://wa.me/919257373668';

const toggle = (list: string[], item: string) =>
  list.includes(item) ? list.filter((x) => x !== item) : [...list, item];

function Choice({
  type,
  name,
  label,
  hint,
  checked,
  onChange,
}: {
  type: 'radio' | 'checkbox';
  name: string;
  label: string;
  hint?: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label
      className={`flex min-h-[46px] cursor-pointer items-center gap-3 rounded-lg px-3.5 py-2.5 ring-inset transition-colors focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-[#0C69B6] ${
        checked ? 'bg-white ring-2 ring-[#0C69B6]' : 'bg-white/60 ring-1 ring-[#0C69B6]/25 hover:bg-white'
      }`}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span
        aria-hidden
        className={`flex h-5 w-5 shrink-0 items-center justify-center ${
          type === 'radio' ? 'rounded-full' : 'rounded'
        } ${checked ? 'bg-[#0C69B6] text-white' : 'bg-white ring-1 ring-inset ring-slate-400'}`}
      >
        {checked ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : null}
      </span>
      <span className="text-[14px] font-medium leading-snug text-[#0B1C2C]">
        {label}
        {hint ? <span className="block text-[13px] font-normal text-slate-600">{hint}</span> : null}
      </span>
    </label>
  );
}

/** Pick what you need, watch the brief write itself, then send it. */
export default function BriefBuilder() {
  const [industryId, setIndustryId] = useState('');
  const [services, setServices] = useState<string[]>([]);
  const [extras, setExtras] = useState<string[]>([]);

  const business = INDUSTRIES.find((i) => i.id === industryId)?.brief ?? 'business';
  // Keep page order, whatever order they were ticked in.
  const wanted = SERVICES.filter((s) => services.includes(s.id)).map((s) => s.name);
  const added = EXTRAS.filter((e) => extras.includes(e));
  const items = [...wanted, ...added];
  const ready = items.length > 0;

  const message = [
    `Hi SlateBiz, I run a ${business}. I’d like to talk about:`,
    ...items.map((item) => `- ${item}`),
  ].join('\n');

  return (
    <section id="brief" className="scroll-mt-header bg-[#EFF6FC] py-14 sm:py-[4.5rem]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-[clamp(1.5rem,2.4vw,1.95rem)] font-normal leading-[1.25] tracking-[-0.01em] text-[#0B1C2C]">
          Tick what you need and we’ll take it from there
        </h2>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div className="space-y-7">
            <fieldset>
              <legend className="text-[15px] font-semibold text-[#0B1C2C]">I run a</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {INDUSTRIES.map((item) => (
                  <Choice
                    key={item.id}
                    type="radio"
                    name="industry"
                    label={item.brief.charAt(0).toUpperCase() + item.brief.slice(1)}
                    checked={industryId === item.id}
                    onChange={() => setIndustryId(item.id)}
                  />
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-[15px] font-semibold text-[#0B1C2C]">I want customers to</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {SERVICES.map((service) => (
                  <Choice
                    key={service.id}
                    type="checkbox"
                    name="services"
                    label={service.action.replace(/ you$/, ' us').replace(/^./, (c) => c.toUpperCase())}
                    hint={service.name}
                    checked={services.includes(service.id)}
                    onChange={() => setServices((list) => toggle(list, service.id))}
                  />
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-[15px] font-semibold text-[#0B1C2C]">I also need</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {EXTRAS.map((extra) => (
                  <Choice
                    key={extra}
                    type="checkbox"
                    name="extras"
                    label={extra}
                    checked={extras.includes(extra)}
                    onChange={() => setExtras((list) => toggle(list, extra))}
                  />
                ))}
              </div>
            </fieldset>
          </div>

          <div className="rounded-xl bg-white p-6 ring-1 ring-slate-200 sm:p-7 lg:sticky lg:top-[calc(var(--site-header-height)+24px)]">
            <h3 className="font-serif text-[21px] font-normal leading-tight text-[#0B1C2C]">Your brief</h3>
            <div aria-live="polite" className="mt-2.5 text-[14px] leading-[1.6] text-slate-700">
              {ready ? (
                <>
                  <p>I run a {business}. I’d like to talk about:</p>
                  <ul className="mt-2 space-y-1.5">
                    {items.map((item) => (
                      <li key={item} className="font-semibold text-[#0B1C2C]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p>Tick at least one thing and your brief appears here.</p>
              )}
            </div>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <p className="text-[14px] font-semibold text-[#0B1C2C]">Every project includes</p>
              <ul className="mt-3 space-y-2">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[14px] leading-[1.5] text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0C69B6]" strokeWidth={2.5} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 grid gap-2.5">
              <Link
                to="/contact/#contact-form"
                state={ready ? { message } : undefined}
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#FF641F] px-6 text-center text-[14px] font-semibold text-white transition-colors hover:bg-[#E55A18] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#0C69B6]"
              >
                {ready ? 'Continue with this brief' : 'Contact us without a brief'}
              </Link>
              {ready ? (
                <a
                  href={`${WHATSAPP}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-lg px-6 text-[14px] font-semibold text-[#0B1C2C] ring-1 ring-inset ring-slate-300 transition-colors hover:bg-slate-50"
                >
                  Open in WhatsApp
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
