import type { ReactNode } from 'react';
import type { ServiceId } from '../../data/services';
import { asset } from '../../lib/asset';

/**
 * The five product screens in the services hero. They are drawn as SVG on one 240 x 320 artboard,
 * so the text and spacing scale together at any tile size.
 */
const SERIF = "'Playfair Display', Georgia, serif";

function Artboard({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 240 320"
      preserveAspectRatio="xMidYMid slice"
      className="block h-full w-full select-none"
      fontFamily="Inter, system-ui, sans-serif"
      aria-hidden
      focusable="false"
    >
      {children}
    </svg>
  );
}

function Photo({
  src,
  x,
  y,
  w,
  h,
  align = 'xMidYMid',
}: {
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  align?: string;
}) {
  return (
    <image
      href={asset(src)}
      x={x}
      y={y}
      width={w}
      height={h}
      preserveAspectRatio={`${align} slice`}
    />
  );
}

function Lines({
  x,
  y,
  size = 11.5,
  leading = 15,
  fill,
  lines,
}: {
  x: number;
  y: number;
  size?: number;
  leading?: number;
  fill: string;
  lines: string[];
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill}>
      {lines.map((line, i) => (
        <tspan key={line} x={x} dy={i ? leading : 0}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

function BrandSite() {
  return (
    <Artboard>
      <defs>
        <linearGradient id="hs-brand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B1C14" stopOpacity="0.75" />
          <stop offset="0.22" stopColor="#0B1C14" stopOpacity="0" />
          <stop offset="0.5" stopColor="#0B1C14" stopOpacity="0.1" />
          <stop offset="0.78" stopColor="#0B1C14" stopOpacity="0.92" />
          <stop offset="1" stopColor="#0B1C14" />
        </linearGradient>
      </defs>
      <rect width="240" height="320" fill="#0B1C14" />
      {/* The picture is wider than the tile; this offset keeps the face and necklace in view. */}
      <Photo src="/services/brand-hero.webp" x={-222} y={0} w={462} h={260} />
      <rect width="240" height="320" fill="url(#hs-brand)" />
      <text x="16" y="28" fontFamily={SERIF} fontSize="13" fill="#E8D5A8">
        B.L. Hissaria Jewellers
      </text>
      <path d="M208 20h16M208 25h16M208 30h16" stroke="#F4F0E6" strokeWidth="1.3" />
      <text x="16" y="222" fontFamily={SERIF} fontSize="23" fill="#F4F0E6">
        <tspan x="16">Jewellery that</tspan>
        <tspan x="16" dy="27">
          tells your story.
        </tspan>
      </text>
      <rect x="16" y="268" width="130" height="32" fill="#C6A15B" />
      <text x="81" y="288" fontSize="11" fontWeight="500" textAnchor="middle" fill="#0B1C14">
        Explore collections
      </text>
    </Artboard>
  );
}

const DAYS = [
  ['Mon', '12'],
  ['Tue', '13'],
  ['Wed', '14'],
  ['Thu', '15'],
];
const TIMES = ['10:00', '10:30', '11:15', '12:00', '4:30', '5:00'];

function BookingApp() {
  return (
    <Artboard>
      <defs>
        <clipPath id="hs-doctor">
          <rect x="16" y="54" width="62" height="70" rx="10" />
        </clipPath>
      </defs>
      <rect width="240" height="320" fill="#FFFFFF" />
      <path
        d="M22 21l-6 6 6 6"
        fill="none"
        stroke="#0B1C2C"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="120" y="31.5" fontSize="13" fontWeight="600" textAnchor="middle" fill="#0B1C2C">
        Book a visit
      </text>
      <g clipPath="url(#hs-doctor)">
        <Photo src="/services/app/ishita.webp" x={16} y={54} w={62} h={70} align="xMidYMin" />
      </g>
      <text x="90" y="74" fontSize="13" fontWeight="600" fill="#0B1C2C">
        Dr. Ishita Banerjee
      </text>
      <text x="90" y="91" fontSize="11.5" fill="#5B6B7B">
        Paediatrics
      </text>
      <circle cx="93.5" cy="109" r="3.5" fill="#1E9E62" />
      <text x="102" y="113" fontSize="11" fill="#1B7F50">
        Available this week
      </text>
      {DAYS.map(([day, date], i) => {
        const on = i === 1;
        return (
          <g key={day} transform={`translate(${16 + i * 53} 140)`}>
            <rect width="49" height="46" rx="9" fill={on ? '#0C69B6' : '#EFF6FC'} />
            <text x="24.5" y="18" fontSize="10" textAnchor="middle" fill={on ? '#D6E8F7' : '#5B6B7B'}>
              {day}
            </text>
            <text
              x="24.5"
              y="36"
              fontSize="14.5"
              fontWeight="600"
              textAnchor="middle"
              fill={on ? '#FFFFFF' : '#0B1C2C'}
            >
              {date}
            </text>
          </g>
        );
      })}
      {TIMES.map((time, i) => {
        const on = i === 2;
        return (
          <g key={time} transform={`translate(${16 + (i % 3) * 71} ${198 + Math.floor(i / 3) * 33})`}>
            <rect
              x="0.5"
              y="0.5"
              width="65"
              height="26"
              rx="7"
              fill={on ? '#E8F2FB' : '#FFFFFF'}
              stroke={on ? '#0C69B6' : '#D5DEE7'}
            />
            <text
              x="33"
              y="17.5"
              fontSize="11.5"
              fontWeight={on ? 600 : 400}
              textAnchor="middle"
              fill={on ? '#0C69B6' : '#33475A'}
            >
              {time}
            </text>
          </g>
        );
      })}
      <rect x="16" y="270" width="208" height="36" rx="10" fill="#0C69B6" />
      <text x="120" y="292.5" fontSize="12.5" fontWeight="600" textAnchor="middle" fill="#FFFFFF">
        Confirm Tue, 11:15
      </text>
    </Artboard>
  );
}

const PRODUCTS = [
  ['Bridal Necklace', '₹2,48,000', 'bridal-necklace'],
  ['Diamond Studs', '₹86,500', 'diamond-studs'],
  ['Gold Kada', '₹64,200', 'gold-kada'],
  ['Mangalsutra', '₹52,800', 'mangalsutra'],
];

function ShopPage() {
  return (
    <Artboard>
      <rect width="240" height="320" fill="#FFFFFF" />
      <path d="M14 20h15M14 25h15M14 30h10" stroke="#0B1C14" strokeWidth="1.4" strokeLinecap="round" />
      <text x="120" y="30" fontFamily={SERIF} fontSize="14" textAnchor="middle" fill="#0B1C14">
        B.L. Hissaria
      </text>
      <g fill="none" stroke="#0B1C14" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M208 20.5h15l1.3 13.5h-17.6z" />
        <path d="M212 23v-3.5a3.5 3.5 0 0 1 7 0V23" />
      </g>
      <circle cx="225" cy="18" r="6" fill="#B08A3E" />
      <text x="225" y="21" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#FFFFFF">
        1
      </text>
      <path d="M0 44.5h240" stroke="#ECE6DB" />
      {PRODUCTS.map(([name, price, file], i) => {
        const x = 12 + (i % 2) * 111;
        const y = 54 + Math.floor(i / 2) * 132;
        return (
          <g key={name}>
            <svg x={x} y={y} width="105" height="92" viewBox="0 0 105 92">
              <Photo src={`/services/product-${file}.webp`} x={0} y={0} w={105} h={92} />
            </svg>
            <path
              transform={`translate(${x + 85} ${y + 8})`}
              d="M6 11.5C-3 5.5 1.5-1 6 2.5 10.5-1 15 5.5 6 11.5z"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.3"
            />
            <text x={x} y={y + 106} fontSize="11" fill="#3E4A43">
              {name}
            </text>
            <text x={x} y={y + 120} fontSize="11.5" fontWeight="600" fill="#0B1C14">
              {price}
            </text>
          </g>
        );
      })}
    </Artboard>
  );
}

function ChatWidget() {
  return (
    <Artboard>
      <defs>
        <clipPath id="hs-widget">
          <rect x="14" y="34" width="212" height="230" rx="14" />
        </clipPath>
        <clipPath id="hs-avatar">
          <circle cx="37" cy="58" r="14" />
        </clipPath>
        <clipPath id="hs-launcher">
          <circle cx="205" cy="291" r="19" />
        </clipPath>
        <filter id="hs-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#000000" floodOpacity="0.35" />
        </filter>
      </defs>
      {/* The website behind the open chat window. */}
      <Photo src="/services/ecom-hero.webp" x={0} y={0} w={240} h={320} align="xMaxYMid" />
      <rect width="240" height="320" fill="#0B1C14" opacity="0.4" />
      <rect x="14" y="34" width="212" height="230" rx="14" fill="#FBF8F3" filter="url(#hs-shadow)" />
      <g clipPath="url(#hs-widget)">
        <rect x="14" y="34" width="212" height="48" fill="#0B1C14" />
        <rect x="14" y="228" width="212" height="36" fill="#FFFFFF" />
        <path d="M14 228h212" stroke="#E9E1D3" />
      </g>
      <g clipPath="url(#hs-avatar)">
        <Photo src="/services/chatbot-avatar.webp" x={23} y={44} w={28} h={28} />
      </g>
      <circle cx="47.5" cy="68" r="3.8" fill="#38C172" stroke="#0B1C14" strokeWidth="1.5" />
      <text x="59" y="56" fontFamily={SERIF} fontSize="13.5" fill="#F4F0E6">
        Sunehri
      </text>
      <text x="59" y="70" fontSize="10" fill="#B9C2BB">
        Replies instantly
      </text>
      <path d="M206 54l8 8M214 54l-8 8" stroke="#F4F0E6" strokeWidth="1.5" strokeLinecap="round" />

      <path d="M34 92h130a10 10 0 0 1 10 10v8a10 10 0 0 1-10 10H24v-18a10 10 0 0 1 10-10z" fill="#EFE8DB" />
      <Lines x={34} y={110} fill="#1B2A21" lines={['Namaste! How can I help?']} size={10.5} />
      <path d="M96 127h110a10 10 0 0 1 10 10v18H96a10 10 0 0 1-10-10v-8a10 10 0 0 1 10-10z" fill="#0B1C14" />
      <Lines x={96} y={145} fill="#F4F0E6" lines={['Are you open Sunday?']} size={10.5} />
      <path d="M34 162h122a10 10 0 0 1 10 10v24H34a10 10 0 0 1-10-10z" fill="#EFE8DB" />
      <Lines
        x={34}
        y={177}
        leading={13}
        size={10.5}
        fill="#1B2A21"
        lines={['Yes, 11 AM to 6 PM.', 'Shall I book a visit?']}
      />
      {(
        [
          [24, 72, 'Book a visit'],
          [101, 62, 'Gold rate'],
          [168, 50, 'Address'],
        ] as const
      ).map(([x, w, label]) => (
        <g key={label}>
          <rect x={x} y="203" width={w} height="19" rx="9.5" fill="#FFFFFF" stroke="#C6A15B" />
          <text x={x + w / 2} y="216" fontSize="9.5" textAnchor="middle" fill="#6B5120">
            {label}
          </text>
        </g>
      ))}
      <text x="26" y="250" fontSize="10.5" fill="#8A8F8B">
        Type your message
      </text>
      <path d="M202 239l13 6.5-13 6.5 2.5-6.5z" fill="#B08A3E" />

      <circle cx="205" cy="291" r="21" fill="#C6A15B" />
      <g clipPath="url(#hs-launcher)">
        <Photo src="/services/chatbot-avatar.webp" x={186} y={272} w={38} h={38} />
      </g>
    </Artboard>
  );
}

function Ticks({ x, y }: { x: number; y: number }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M0 4l2.8 2.8L8.5 0M5.5 6.2l.6.6L12 0"
      fill="none"
      stroke="#53BDEB"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function WhatsAppChat() {
  return (
    <Artboard>
      <defs>
        <pattern id="hs-wallpaper" width="58" height="58" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#E3DACD" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="10" cy="11" r="5" />
            <path d="M33 6l3 5 5 .8-3.7 3.8.9 5.2-5.2-2.5" />
            <path d="M8 36h12v9H8zM8 36l6 5 6-5" />
            <path d="M39 38c-6-4-2-9 1-5.5 3-3.5 7 1.5-1 5.5zM50 22v7M46.5 25.5h7" />
            <path d="M30 52c3-4 6 4 9 0" />
          </g>
        </pattern>
        <clipPath id="hs-wa-photo">
          <rect x="13" y="100" width="142" height="76" rx="6" />
        </clipPath>
        <clipPath id="hs-wa-avatar">
          <circle cx="42" cy="26" r="14" />
        </clipPath>
      </defs>
      <rect width="240" height="320" fill="#EFE7DD" />
      <rect y="52" width="240" height="268" fill="url(#hs-wallpaper)" />

      <rect width="240" height="52" fill="#008069" />
      <g fill="none" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 26H8M12.5 21l-5 5 5 5" />
        <rect x="170" y="20.5" width="13" height="11" rx="2.5" />
        <path d="M183 24.5l5-3v9l-5-3" />
      </g>
      <path
        transform="translate(198 18.5) scale(.68)"
        d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1z"
        fill="#FFFFFF"
      />
      <g fill="#FFFFFF">
        <circle cx="226" cy="20.5" r="1.5" />
        <circle cx="226" cy="26" r="1.5" />
        <circle cx="226" cy="31.5" r="1.5" />
      </g>
      <g clipPath="url(#hs-wa-avatar)">
        <Photo src="/services/product-bridal-necklace.webp" x={28} y={12} w={28} h={28} />
      </g>
      <text x="63" y="24" fontSize="12.5" fontWeight="600" fill="#FFFFFF">
        B.L. Hissaria
      </text>
      <text x="63" y="38" fontSize="10" fill="#D3EBE6">
        online
      </text>

      <path d="M64 61h158l8 0-6 7v16a7 7 0 0 1-7 7H64a7 7 0 0 1-7-7V68a7 7 0 0 1 7-7z" fill="#D9FDD3" />
      <Lines x={65} y={74.5} size={10.8} fill="#111B21" lines={['Bridal sets under 3 lakh?']} />
      <text x="178" y="86.5" fontSize="8.5" fill="#667781">
        11:02
      </text>
      <Ticks x={204} y={79.5} />

      <path d="M4 97h148a7 7 0 0 1 7 7v147a7 7 0 0 1-7 7H17a7 7 0 0 1-7-7V104z" fill="#FFFFFF" />
      <g clipPath="url(#hs-wa-photo)">
        <Photo src="/services/product-bridal-necklace.webp" x={13} y={100} w={142} h={76} />
      </g>
      <text x="18" y="191" fontSize="11" fontWeight="600" fill="#111B21">
        Bridal Necklace
      </text>
      <text x="18" y="205" fontSize="10.8" fill="#111B21">
        ₹2,48,000
      </text>
      <text x="128" y="205" fontSize="8.5" fill="#667781">
        11:02
      </text>
      <path d="M10 212.5h149M10 235.5h149" stroke="#E9EDEF" />
      <g fontSize="11" fontWeight="500" textAnchor="middle" fill="#027EB5">
        <text x="84.5" y="228">
          View catalogue
        </text>
        <text x="84.5" y="251">
          Book a visit
        </text>
      </g>

      <path d="M155 264h67l8 0-6 7v2a7 7 0 0 1-7 7h-62a7 7 0 0 1-7-7v-2a7 7 0 0 1 7-7z" fill="#D9FDD3" />
      <text x="153" y="276" fontSize="10.8" fill="#111B21">
        Saturday?
      </text>
      <Ticks x={211} y={269.5} />

      <rect x="7" y="287" width="190" height="27" rx="13.5" fill="#FFFFFF" />
      <circle cx="21" cy="300.5" r="5.5" fill="none" stroke="#667781" strokeWidth="1.2" />
      <path
        d="M18.5 302c1.5 1.8 3.5 1.8 5 0M19.3 299v.2M22.7 299v.2"
        fill="none"
        stroke="#667781"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <text x="33" y="304.5" fontSize="11" fill="#8696A0">
        Message
      </text>
      <circle cx="217" cy="300.5" r="14" fill="#00A884" />
      <rect x="214.3" y="293" width="5.4" height="9.5" rx="2.7" fill="#FFFFFF" />
      <path
        d="M211.5 300a5.5 5.5 0 0 0 11 0M217 305.5v2.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </Artboard>
  );
}

const SCREENS: Record<ServiceId, () => JSX.Element> = {
  branding: BrandSite,
  hospital: BookingApp,
  ecommerce: ShopPage,
  chatbot: ChatWidget,
  whatsapp: WhatsAppChat,
};

export default function HeroScreen({ id }: { id: ServiceId }) {
  const Screen = SCREENS[id];
  return <Screen />;
}
