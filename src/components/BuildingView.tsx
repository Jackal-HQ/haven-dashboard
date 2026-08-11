import { useState } from 'react'
import { CameraIcon, DoorIcon, RunnerIcon, ExpandIcon } from './Icons'
import { buildingMarkers, type BuildingMarker } from '../data/mock'

const floors = ['RF', '2', '1', 'B'] as const

function MarkerPin({ marker }: { marker: BuildingMarker }) {
  const isAlert = marker.status === 'alert'
  const Icon =
    marker.type === 'camera' ? CameraIcon : marker.type === 'door' ? DoorIcon : RunnerIcon

  const color =
    marker.type === 'person' || isAlert
      ? 'bg-danger text-white shadow-danger/50'
      : marker.type === 'door'
        ? 'bg-accent text-white shadow-accent/50'
        : 'bg-ok text-white shadow-ok/50'

  return (
    <div
      className="group absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
    >
      {isAlert && (
        <span className="absolute inset-0 -m-1 rounded-full bg-danger/40 animate-ping" />
      )}
      <button
        className={`relative grid place-items-center w-8 h-8 rounded-full ring-2 ring-white/20 shadow-lg ${color}`}
      >
        <Icon width={16} height={16} />
      </button>
      <div className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-black/85 px-2 py-1 text-[11px] text-white opacity-0 transition group-hover:opacity-100">
        {marker.label}
      </div>
    </div>
  )
}

export default function BuildingView() {
  const [floor, setFloor] = useState<string>('1')

  return (
    <div className="relative flex flex-col flex-1 min-h-0 rounded-2xl border border-border bg-panel overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 z-20">
        <h2 className="text-sm font-semibold tracking-wider text-white/90">3D BUILDING VIEW</h2>
        <span className="flex items-center gap-1.5 text-xs text-ok">
          <span className="w-2 h-2 rounded-full bg-ok animate-pulse" />
          LIVE SCAN
        </span>
        <div className="flex-1" />
        <button className="grid place-items-center w-8 h-8 rounded-lg bg-panel-2 border border-border text-white/70 hover:text-white">
          <ExpandIcon width={16} height={16} />
        </button>
      </div>

      {/* Unreal Pixel Streaming placeholder ------------------------------- */}
      <div className="relative flex-1 min-h-0 mx-3 mb-3 rounded-xl overflow-hidden border border-border bg-[#05070f]">
        {/* Scan-grid backdrop (stand-in for the streamed UE frame) */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(rgba(45,108,255,0.10) 1px, transparent 1px), linear-gradient(90deg, rgba(45,108,255,0.10) 1px, transparent 1px)',
            backgroundSize: '38px 38px',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 40%, rgba(45,108,255,0.18), transparent 60%)',
          }}
        />

        {/* Center stub label */}
        <div className="absolute inset-0 grid place-items-center text-center px-6">
          <div>
            <div className="text-xs tracking-[0.3em] text-accent/80 mb-2">
              UNREAL PIXEL STREAM
            </div>
            <div className="text-sm text-white/40 max-w-sm">
              Live LiDAR + 3DGS building model renders here.
              <br />
              Connect the WebRTC stream to replace this placeholder.
            </div>
          </div>
        </div>

        {/* Overlaid markers (camera / door / person) */}
        {buildingMarkers.map((m) => (
          <MarkerPin key={m.id} marker={m} />
        ))}

        {/* Floor selector */}
        <div className="absolute right-3 top-3 flex flex-col gap-1.5 rounded-xl bg-black/40 p-1.5 backdrop-blur">
          {floors.map((f) => (
            <button
              key={f}
              onClick={() => setFloor(f)}
              className={[
                'w-9 h-9 rounded-lg text-sm font-semibold transition',
                floor === f
                  ? 'bg-accent text-white'
                  : 'bg-panel-2/80 text-white/60 hover:text-white',
              ].join(' ')}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
