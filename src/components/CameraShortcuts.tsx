import { CameraIcon } from './Icons'
import { cameraShortcuts } from '../data/mock'

export default function CameraShortcuts() {
  return (
    <section className="rounded-2xl border border-border bg-panel p-3">
      <div className="flex items-center mb-2 px-1">
        <h2 className="text-sm font-semibold tracking-wider text-white/90">
          LIVE CAMERA SHORTCUTS
        </h2>
        <div className="flex-1" />
        <button className="text-xs font-semibold text-accent hover:underline">
          VIEW ALL CAMERAS
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {cameraShortcuts.map((cam) => (
          <button
            key={cam.id}
            className="group relative aspect-video rounded-xl overflow-hidden border border-border bg-panel-2 text-left hover:border-accent/60 transition"
          >
            {/* Thumbnail placeholder */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(135deg, #0f1b30 0%, #14233d 50%, #0b1426 100%)',
              }}
            />
            <CameraIcon
              className="absolute inset-0 m-auto text-white/15 group-hover:text-white/25 transition"
              width={36}
              height={36}
            />

            {cam.live && (
              <span className="absolute top-1.5 right-1.5 flex items-center gap-1 rounded bg-danger/90 px-1.5 py-0.5 text-[10px] font-bold text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                LIVE
              </span>
            )}

            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent px-2 py-1.5">
              <span className="text-xs font-medium text-white">{cam.name}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
