import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { ServiceId } from '../../data/services';
import {
  AuraConnectScreen,
  AuraCrmScreen,
  BrandDesktopScreen,
  ChatbotScreen,
  EcommerceDesktopScreen,
  HospitalAppScreen,
  HospitalDesktopScreen,
} from './ShowcaseScreens';

export type DemoPart = { screen: ReactNode; label: string };

/** The chats are laid out narrower than the app so their text stays readable in the frame. */
const CHAT_WIDTH = 290;
const APP_WIDTH = 390;

export const DEMOS: Record<
  ServiceId,
  { site?: DemoPart & { url: string }; phone?: DemoPart & { width: number } }
> = {
  branding: {
    site: { screen: <BrandDesktopScreen />, label: 'Brand website demo', url: 'www.blhissaria.com' },
  },
  hospital: {
    site: {
      screen: <HospitalDesktopScreen />,
      label: 'Hospital website demo',
      url: 'hospital-erp-ten.vercel.app',
    },
    phone: { screen: <HospitalAppScreen />, label: 'Patient app demo', width: APP_WIDTH },
  },
  ecommerce: {
    site: { screen: <EcommerceDesktopScreen />, label: 'Online store demo', url: 'Online boutique' },
  },
  chatbot: { 
    phone: { screen: <ChatbotScreen />, label: 'Website chatbot demo', width: CHAT_WIDTH },
  },
  whatsapp: {
    site: { screen: <AuraCrmScreen />, label: 'CRM demo', url: 'Aura Connect CRM' },
    phone: { screen: <AuraConnectScreen />, label: 'WhatsApp chat demo', width: CHAT_WIDTH },
  },
};

const SITE = { width: 860, height: 540 };
const PHONE_RATIO = 830 / 390;

/** Lays the screen out at its native size, then scales it to whatever width the frame has. */
function Scaled({ size, children }: { size: typeof SITE; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.6);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setScale(el.clientWidth / size.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, [size.width]);

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden"
      style={{ aspectRatio: `${size.width} / ${size.height}` }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left text-left [&_*]:[scrollbar-width:none]"
        style={{ width: size.width, height: size.height, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

export function SiteWindow({
  url,
  children,
  className = '',
}: {
  url: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl bg-white shadow-[0_18px_40px_-20px_rgba(7,33,56,0.3)] ring-1 ring-[#0B1C2C]/10 ${className}`}
    >
      <p className="truncate bg-white px-4 py-1.5 text-center text-[11px] text-slate-500">{url}</p>
      <Scaled size={SITE}>{children}</Scaled>
    </div>
  );
}

export function Handset({
  width,
  children,
  className = '',
}: {
  width: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[1.6rem] bg-[#0B1C2C] p-1.5 shadow-[0_18px_40px_-18px_rgba(7,33,56,0.4)] ${className}`}
    >
      <div className="overflow-hidden rounded-[1.25rem] bg-white">
        <Scaled size={{ width, height: Math.round(width * PHONE_RATIO) }}>{children}</Scaled>
      </div>
    </div>
  );
}
