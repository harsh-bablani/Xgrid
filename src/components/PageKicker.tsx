import type { ReactNode } from 'react';

type Tone = 'blue' | 'orange' | 'green' | 'dark';

type Props = {
  children: ReactNode;
  className?: string;
  align?: 'left' | 'center';
  tone?: Tone;
};

const tones: Record<Tone, string> = {
  blue: 'border-[#0C69B6]/40 bg-white/95 text-[#0C69B6]',
  orange: 'border-[#FF641F]/40 bg-white/95 text-[#FF641F]',
  green: 'border-[#128C7E]/40 bg-white/95 text-[#128C7E]',
  dark: 'border-white/25 bg-white/10 text-white',
};

/** Oval section/page kicker — same treatment as JewelBiz / CuraBiz heroes. */
export default function PageKicker({
  children,
  className = '',
  align = 'left',
  tone = 'blue',
}: Props) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-[12px] font-medium shadow-sm sm:text-[13px] ${tones[tone]} ${
        align === 'center' ? 'mx-auto' : ''
      } ${className}`}
    >
      {children}
    </span>
  );
}
