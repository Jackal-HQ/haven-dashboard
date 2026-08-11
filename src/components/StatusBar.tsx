import { facilityStats, type FacilityStat } from '../data/mock'

const dot: Record<FacilityStat['tone'], string> = {
  ok: 'bg-ok',
  warn: 'bg-warn',
  danger: 'bg-danger',
  neutral: 'bg-accent',
}

const text: Record<FacilityStat['tone'], string> = {
  ok: 'text-ok',
  warn: 'text-warn',
  danger: 'text-danger',
  neutral: 'text-accent',
}

export default function StatusBar() {
  return (
    <footer className="flex flex-wrap items-center gap-x-8 gap-y-2 px-5 h-12 border-t border-border bg-panel/60 text-sm">
      {facilityStats.map((s) => (
        <div key={s.label} className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${dot[s.tone]}`} />
          <span className="text-white/55">{s.label}:</span>
          <span className={`font-bold tabular-nums ${text[s.tone]}`}>{s.value}</span>
        </div>
      ))}
    </footer>
  )
}
