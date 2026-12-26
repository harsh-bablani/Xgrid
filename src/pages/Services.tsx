import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import BriefBuilder from '../components/services/BriefBuilder';
import IndustryPlan from '../components/services/IndustryPlan';
import ServiceChapter from '../components/services/ServiceChapter';
import ServicesHero from '../components/services/ServicesHero';
import { LEAD_STAGES, PROCESS, SERVICES, SERVICES_FAQ } from '../data/services';

const [branding, hospital, ecommerce, chatbot, whatsapp] = SERVICES;

export default function Services() {
  return (
    <div className="w-full bg-white">
      <ServicesHero />
      <div>
        <ServiceChapter service={branding} layout="right" tone="white" />
        <ServiceChapter service={hospital} layout="left" tone="pale" />
        <ServiceChapter service={ecommerce} layout="right" tone="white" />
        <ServiceChapter service={chatbot} layout="left" tone="pale" />
        <ServiceChapter service={whatsapp} layout="right" tone="white">
          <LeadStages />
        </ServiceChapter>
      </div>

      <IndustryPlan />
      <Process />
      <BriefBuilder />
      <Faq />
    </div>
  );
}

function LeadStages() {
  return (
    <div className="mt-12">
      <p className="text-[14px] font-semibold text-[#0B1C2C]">Every chat moves through one pipeline</p>
      <ol className="mt-3 grid gap-1 sm:grid-cols-5">
        {LEAD_STAGES.map((stage, i) => (
          <li
            key={stage}
            className={`px-4 py-2.5 text-[13.5px] font-medium first:rounded-t-lg last:rounded-b-lg sm:first:rounded-l-lg sm:first:rounded-tr-none sm:last:rounded-r-lg sm:last:rounded-bl-none ${
              i === LEAD_STAGES.length - 1 ? 'bg-[#0C69B6] text-white' : 'text-[#0B1C2C]'
            }`}
            style={
              i === LEAD_STAGES.length - 1
                ? undefined
                : { backgroundColor: `rgba(12, 105, 182, ${0.1 + i * 0.09})` }
            }
          >
            {stage}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Process() {
  return (
    <section className="bg-[#0B1C2C] py-14 text-white sm:py-[4.5rem]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-[clamp(1.5rem,2.4vw,1.95rem)] font-normal leading-[1.25] tracking-[-0.01em]">
          You’ll know what happens next at every step
        </h2>
        <ol className="mt-9 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <li key={step.title} className="flex flex-col border-t border-white/25 pt-4">
              <h3 className="font-sans text-[16px] font-semibold leading-snug">
                {i + 1}. {step.title}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-slate-300">{step.body}</p>
              <p className="mt-3 text-[14px] font-medium leading-[1.5]">{step.result}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="bg-white py-14 sm:py-[4.5rem]">
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.9fr] lg:px-8">
        <div>
          <h2 className="font-serif text-[clamp(1.5rem,2.4vw,1.95rem)] font-normal leading-[1.25] tracking-[-0.01em] text-[#0B1C2C]">
            Questions we hear a lot
          </h2>
          <p className="mt-4 text-[14.5px] leading-[1.6] text-slate-600">
            Something else on your mind?{' '}
            <Link
              to="/contact/#contact-form"
              className="font-semibold text-[#0C69B6] underline underline-offset-4 hover:decoration-2"
            >
              Ask us
            </Link>
          </p>
        </div>
        <div className="border-b border-slate-200">
          {SERVICES_FAQ.map((faq) => (
            <details key={faq.question} className="group border-t border-slate-200">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-[15px] font-medium leading-snug text-[#0B1C2C] hover:text-[#0C69B6] [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus
                  className="h-4 w-4 shrink-0 text-[#0C69B6] transition-transform duration-200 group-open:rotate-45"
                  aria-hidden
                />
              </summary>
              <p className="max-w-[65ch] pb-6 text-[14.5px] leading-[1.7] text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
