import { useState } from 'react'
import { CameraIcon, MapIcon, HeadsetIcon } from './Icons'
import { facility } from '../data/mock'

const quickAccess = [
  { id: 'live', label: 'Live View', sub: 'Cameras', Icon: CameraIcon },
  { id: 'floor', label: 'Floor Plan', sub: 'Maps', Icon: MapIcon },
] as const

export default function Sidebar() {
  const [active, setActive] = useState<string>('live')

  return (
    <aside className="flex flex-col gap-4 w-64 shrink-0 p-4 border-r border-border bg-panel/40 overflow-y-auto scroll-thin">
      {/* Facility */}
      <section>
        <h2 className="text-[11px] tracking-[0.25em] text-muted mb-2">FACILITY</h2>
        <div className="text-xl font-bold text-white leading-snug">{facility.name}</div>
        <div className="mt-1 text-sm text-white/60">
          {facility.addressLine1}
          <br />
          {facility.addressLine2}
        </div>
      </section>

      {/* Quick access */}
      <section>
        <h2 className="text-[11px] tracking-[0.25em] text-muted mb-2">QUICK ACCESS</h2>
        <div className="flex flex-col gap-2">
          {quickAccess.map(({ id, label, sub, Icon }) => {
            const isActive = active === id
            return (
              <button
                key={id}
                onClick={() => setActive(id)}
                className={[
                  'flex items-center gap-3 px-3 py-3 rounded-xl border text-left transition',
                  isActive
                    ? 'bg-accent border-accent text-white shadow-lg shadow-accent/20'
                    : 'bg-panel-2 border-border text-white/80 hover:border-accent/50',
                ].join(' ')}
              >
                <Icon width={20} height={20} />
                <div className="leading-tight">
                  <div className="text-sm font-semibold">{label}</div>
                  <div className={isActive ? 'text-xs text-white/70' : 'text-xs text-muted'}>
                    {sub}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      <div className="flex-1" />

      {/* Support */}
      <section className="rounded-xl border border-border bg-panel-2 p-3">
        <div className="flex items-center gap-2 text-muted">
          <HeadsetIcon width={18} height={18} />
          <span className="text-[11px] tracking-[0.2em]">NEED HELP?</span>
        </div>
        <div className="mt-1 text-sm font-semibold text-white/90">Call Support</div>
        <div className="text-lg font-bold text-accent tracking-wide">1-844-EXEC-PRO</div>
      </section>
    </aside>
  )
}
