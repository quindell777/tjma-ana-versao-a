import { cn } from '@/lib/cn'
import { BalanceA } from './AnaMark'

/** Painel do login: a marca em traço, grande, oscilando sobre uma grade fina — sem 3D. */
export function LoginArt({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('size-full overflow-hidden', className)}>
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: 'linear-gradient(var(--color-paper-white) 1px, transparent 1px), linear-gradient(90deg, var(--color-paper-white) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(70% 60% at 50% 40%, #000, transparent)',
        }}
      />
      <div className="absolute top-[12%] left-1/2 w-[min(62%,440px)] -translate-x-1/2">
        <BalanceA rock className="w-full drop-shadow-[0_20px_30px_rgba(0,0,0,0.25)]" />
      </div>
    </div>
  )
}
