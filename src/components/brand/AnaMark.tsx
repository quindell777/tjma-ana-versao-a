import { useId } from 'react'
import { cn } from '@/lib/cn'

/**
 * Marca da Versão A, desenhada em SVG: o "A" da ANA cujo travessão vira o braço de uma balança,
 * com dois pratos. `rock` faz a balança oscilar (usado na presença e no login).
 */
export function BalanceA({ rock, speed = 'slow', stroke = 'var(--color-paper-white)', className }: { rock?: boolean; speed?: 'slow' | 'fast'; stroke?: string; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden>
      <path d="M12.5 31 L20 9.5 L27.5 31" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <g className={cn(rock && (speed === 'fast' ? 'ana-rock-fast' : 'ana-rock'))} style={{ transformOrigin: '20px 21px', transformBox: 'view-box' }}>
        <path d="M7.5 21 H32.5" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M7.5 21 V24 M32.5 21 V24" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M4.5 24 H10.5 A3 3 0 0 1 4.5 24 Z M29.5 24 H35.5 A3 3 0 0 1 29.5 24 Z" fill={stroke} />
      </g>
      <circle cx="20" cy="8.4" r="1.9" fill={stroke} />
    </svg>
  )
}

export function AnaMark({ size = 36, pulse = false, className }: { size?: number; pulse?: boolean; className?: string }) {
  const id = useId()
  return (
    <span
      aria-hidden
      className={cn('relative inline-block shrink-0', pulse && 'motion-safe:animate-pulse', className)}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 40 40" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--color-brand-500)" />
            <stop offset="1" stopColor="var(--color-brand-800)" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill={`url(#${id})`} />
      </svg>
      <BalanceA className="absolute inset-0 size-full" />
    </span>
  )
}

/** Logotipo completo: marca + "ana" + selo TJMA. */
export function Logo({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <AnaMark size={size} />
      <span className="leading-none font-extrabold tracking-[-0.05em]" style={{ fontSize: size * 0.72 }}>ana</span>
      <span className="h-4 w-px bg-line" />
      <span className="text-[10px] font-w480 tracking-[0.2em] text-slate-gray uppercase">TJMA</span>
    </span>
  )
}
