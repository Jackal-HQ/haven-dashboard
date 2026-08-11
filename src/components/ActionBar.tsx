import { MegaphoneIcon } from './Icons'

export default function ActionBar() {
  return (
    <div className="flex">
      <button
        onClick={() => alert('Push Alert to Staff — wire to notification service')}
        className="flex items-center justify-center gap-3 w-full px-5 py-3.5 rounded-2xl bg-warn text-black font-bold tracking-wide shadow-lg shadow-warn/20 hover:brightness-105 active:brightness-95 transition"
      >
        <MegaphoneIcon width={20} height={20} />
        PUSH ALERT TO STAFF
      </button>
    </div>
  )
}
