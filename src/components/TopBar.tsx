import { ShieldIcon, AlertIcon, UserIcon } from './Icons'
import { activeIncident } from '../data/mock'

export default function TopBar() {
  const now = new Date()
  const time = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
  const date = now
    .toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    .toUpperCase()

  return (
    <header className="flex items-center gap-4 px-5 h-[72px] border-b border-border bg-panel/60">
      {/* Brand */}
      <div className="flex items-center gap-3 pr-5">
        <div className="grid place-items-center w-10 h-10 rounded-lg bg-accent-soft text-accent">
          <ShieldIcon width={22} height={22} />
        </div>
        <div className="leading-tight">
          <div className="text-lg font-bold tracking-[0.2em] text-white">EXECPRO</div>
          <div className="text-[10px] tracking-[0.35em] text-muted">FACILITY INTELLIGENCE</div>
        </div>
      </div>

      {/* System status */}
      <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-panel-2 border border-border">
        <span className="w-2 h-2 rounded-full bg-ok shadow-[0_0_8px_2px] shadow-ok/50" />
        <span className="text-sm font-medium text-white/90">SYSTEM ONLINE</span>
      </div>

      {/* Active incident banner */}
      {activeIncident.active && (
        <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-danger/10 border border-danger/40">
          <AlertIcon className="text-danger" width={20} height={20} />
          <div className="leading-tight">
            <div className="text-xs font-bold tracking-wider text-danger">
              {activeIncident.title}
            </div>
            <div className="text-sm font-semibold text-white/90">{activeIncident.detail}</div>
          </div>
        </div>
      )}

      <div className="flex-1" />

      {/* Admin + clock */}
      <div className="flex items-center gap-2 text-sm text-white/80">
        <UserIcon width={18} height={18} className="text-muted" />
        <span className="font-medium tracking-wide">ADMIN</span>
      </div>
      <div className="text-right leading-tight pl-4 border-l border-border">
        <div className="text-[11px] tracking-widest text-muted">{date}</div>
        <div className="text-lg font-bold text-white tabular-nums">
          {time} <span className="text-xs font-medium text-muted">EST</span>
        </div>
      </div>
    </header>
  )
}
