import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check, Maximize2 } from 'lucide-react';
import type { Service } from '../../data/services';
import DeviceExpandOverlay from './DeviceExpandOverlay';
import { LiveLinkProvider } from './LiveLinkModal';
import { DEMOS, Handset, SiteWindow } from './ServiceDemo';

type Props = {
  service: Service;
  /** Which side the demo sits on. */
  layout: 'left' | 'right';
  tone: 'white' | 'pale';
  children?: ReactNode;
};

const TONES = {
  white: { section: 'bg-white', title: 'text-[#0B1C2C]', body: 'text-slate-600', accent: 'text-[#0C69B6]' },
  pale: { section: 'bg-[#F5F9FD]', title: 'text-[#0B1C2C]', body: 'text-slate-600', accent: 'text-[#0C69B6]' },
};

export default function ServiceChapter({ service, layout, tone, children }: Props) {
  const [expanded, setExpanded] = useState<'laptop' | 'phone' | null>(null);
  const demo = DEMOS[service.id];
  const t = TONES[tone];
  const external = service.link.href.startsWith('http');
  const linkClass =
    'inline-flex min-h-[44px] items-center justify-center rounded-lg px-5 text-[14px] font-semibold transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-current bg-[#0C69B6] text-white hover:bg-[#095390]';

  const intro = (
    <div>
      <h2
        className={`font-serif text-[clamp(1.5rem,2.4vw,1.95rem)] font-normal leading-[1.25] tracking-[-0.01em] ${t.title}`}
      >
        {service.name}
      </h2>
      <p className={`mt-3 max-w-[34rem] text-[15px] leading-[1.7] ${t.body}`}>{service.lead}</p>
    </div>
  );

  const details = (
    <div>
      <ul className="space-y-2">
        {service.points.map((point) => (
          <li key={point} className={`flex gap-2.5 text-[14px] leading-[1.55] ${t.body}`}>
            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${t.accent}`} strokeWidth={2.5} aria-hidden />
            {point}
          </li>
        ))}
      </ul>
      <p className={`mt-4 text-[14px] leading-[1.6] ${t.body}`}>
        <span className={`font-semibold ${t.title}`}>Made for:</span> {service.audience}.
      </p>
      <div className="mt-6">
        {external ? (
          <a href={service.link.href} target="_blank" rel="noreferrer" className={linkClass}>
            {service.link.label}
          </a>
        ) : (
          <Link to={service.link.href} className={linkClass}>
            {service.link.label}
          </Link>
        )}
      </div>
    </div>
  );

  const enlargeClass = `inline-flex min-h-[40px] items-center gap-1.5 text-[13px] font-semibold underline-offset-4 hover:underline ${t.accent}`;

  const visual = (
    <div className="min-w-0">
      <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:items-end">
        {demo.site ? (
          <div role="group" aria-label={demo.site.label} className="w-full min-w-0 sm:flex-1">
            <SiteWindow url={demo.site.url}>{demo.site.screen}</SiteWindow>
          </div>
        ) : null}
        {demo.phone ? (
          <div
            role="group"
            aria-label={demo.phone.label}
            className={
              demo.site
                ? 'w-[62%] shrink-0 sm:w-[30%]'
                : 'w-full max-w-[225px]'
            }
          >
            <Handset width={demo.phone.width}>{demo.phone.screen}</Handset>
          </div>
        ) : null}
      </div>
      <div className={`mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 ${
          demo.site ? 'justify-between' : 'justify-center'
        }`}>
        <p className={`text-[13px] leading-[1.5] ${t.body}`}>{service.tryIt}</p>
        <div className="flex flex-wrap gap-x-6">
          {demo.site ? (
            <button type="button" className={enlargeClass} onClick={() => setExpanded('laptop')}>
              <Maximize2 className="h-3.5 w-3.5" aria-hidden />
              {demo.phone ? (service.id === 'whatsapp' ? 'Enlarge CRM' : 'Enlarge website') : 'Enlarge'}
            </button>
          ) : null}
          {demo.phone ? (
            <button type="button" className={enlargeClass} onClick={() => setExpanded('phone')}>
              <Maximize2 className="h-3.5 w-3.5" aria-hidden />
              {demo.site ? (service.id === 'whatsapp' ? 'Enlarge WhatsApp' : 'Enlarge app') : 'Enlarge'}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );

  return (
    <LiveLinkProvider>
      <section
        id={service.id}
        className={`scroll-mt-[var(--site-header-height)] py-14 sm:py-[4.5rem] ${t.section}`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div
            className={`grid items-center gap-x-14 gap-y-9 ${
              layout === 'left' ? 'lg:grid-cols-[1.35fr_1fr]' : 'lg:grid-cols-[1fr_1.35fr]'
            }`}
          >
            <div className={layout === 'left' ? 'lg:order-2' : ''}>
              {intro}
              <div className="mt-5">{details}</div>
            </div>
            {visual}
          </div>
          {children}
        </div>
      </section>

      {demo.site ? (
        <DeviceExpandOverlay
          open={expanded === 'laptop'}
          mode="laptop"
          title={demo.site.label}
          urlLabel={demo.site.url}
          onClose={() => setExpanded(null)}
        >
          {demo.site.screen}
        </DeviceExpandOverlay>
      ) : null}
      {demo.phone ? (
        <DeviceExpandOverlay
          open={expanded === 'phone'}
          mode="phone"
          title={demo.phone.label}
          phoneDesignWidth={demo.phone.width}
          onClose={() => setExpanded(null)}
        >
          {demo.phone.screen}
        </DeviceExpandOverlay>
      ) : null}
    </LiveLinkProvider>
  );
}
