// Lightweight inline SVG icons. Inherit color via `currentColor`.
import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = (props: IconProps) => ({
  width: 18,
  height: 18,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  ...props,
})

export const ShieldIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
    <circle cx="12" cy="11" r="2.4" />
  </svg>
)

export const CameraIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3" y="7" width="13" height="10" rx="2" />
    <path d="M16 10l5-2.5v9L16 14" />
  </svg>
)

export const MapIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z" />
    <path d="M9 4v14M15 6v14" />
  </svg>
)

export const DoorIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M6 3h9v18H6zM15 3l3 1v16l-3 1" />
    <circle cx="12" cy="12" r="0.8" fill="currentColor" />
  </svg>
)

export const RunnerIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="13" cy="5" r="1.8" />
    <path d="M12 21l1.5-5-3-2 1-5 3 2 2 1M9 12l-2 1M14 14l2 4" />
  </svg>
)

export const AlertIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 4l9 16H3L12 4z" />
    <path d="M12 10v4M12 17.5v.01" />
  </svg>
)

export const MegaphoneIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3 11l13-5v12L3 13v-2zM3 11H2v2h1M7 14v3a2 2 0 002 2" />
  </svg>
)

export const ExpandIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
  </svg>
)

export const HeadsetIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 13v-1a8 8 0 0116 0v1" />
    <rect x="3" y="13" width="3.5" height="6" rx="1.2" />
    <rect x="17.5" y="13" width="3.5" height="6" rx="1.2" />
    <path d="M19 19v1a3 3 0 01-3 3h-2" />
  </svg>
)

export const UserIcon = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="8" r="3.2" />
    <path d="M5 20a7 7 0 0114 0" />
  </svg>
)
