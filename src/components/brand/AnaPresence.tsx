import { cn } from '@/lib/cn'
import { BalanceA } from './AnaMark'

export type AnaState = 'idle' | 'thinking' | 'responding'

const labels: Record<AnaState, string> = {
  idle: 'ANA pronta',
  thinking: 'ANA analisando',
  responding: 'ANA respondendo',
}

/**
 * Presença da ANA sem 3D: a balança da marca oscila devagar; ao analisar, oscila rápido
 * com um anel tracejado girando; ao responder, o fundo acende.
 */
export function AnaPresence({ state = 'idle', size = 160, className }: { state?: AnaState; size?: number; className?: string }) {
  return (
    <div role="img" aria-label={labels[state]} className={cn('relative grid shrink-0 place-items-center', className)} style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className={cn('absolute inset-0 size-full transition-opacity', state === 'thinking' ? 'ana-spin opacity-100' : 'opacity-0')} aria-hidden>
        <circle cx="50" cy="50" r="47" fill="none" stroke="var(--color-brand-400)" strokeWidth="2" strokeDasharray="6 9" strokeLinecap="round" />
      </svg>
      <span
        className={cn('grid place-items-center rounded-[28%] transition-[box-shadow,background] duration-500', state === 'responding' && 'ana-glow')}
        style={{
          width: size * 0.72,
          height: size * 0.72,
          background: state === 'responding' ? 'linear-gradient(150deg, var(--color-brand-400), var(--color-brand-700))' : 'linear-gradient(150deg, var(--color-brand-500), var(--color-brand-800))',
          boxShadow: '0 12px 28px -10px oklch(from var(--color-brand-700) l c h / 0.55)',
        }}
      >
        <BalanceA rock speed={state === 'thinking' ? 'fast' : 'slow'} className="size-[78%]" />
      </span>
    </div>
  )
}
