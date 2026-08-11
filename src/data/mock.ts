// Mock data for the ExecPro facility dashboard.
// Swap these out for live API/telemetry feeds later.

export type MarkerType = 'camera' | 'door' | 'person'

export interface BuildingMarker {
  id: string
  type: MarkerType
  label: string
  /** Position as a percentage of the building view (0–100), top-left origin. */
  x: number
  y: number
  status?: 'ok' | 'alert'
}

export interface CameraShortcut {
  id: string
  name: string
  live: boolean
  /** Optional thumbnail URL; falls back to a gradient placeholder. */
  thumbnail?: string
}

export interface Facility {
  name: string
  addressLine1: string
  addressLine2: string
}

export interface FacilityStat {
  label: string
  value: string
  tone: 'ok' | 'warn' | 'danger' | 'neutral'
}

export const facility: Facility = {
  name: 'Coral Shores High School',
  addressLine1: '12001 Turtle Lake Rd',
  addressLine2: 'Coral Springs, FL 33076',
}

export const activeIncident = {
  active: true,
  title: 'ACTIVE INCIDENT',
  detail: 'Unauthorized Entry',
}

export const buildingMarkers: BuildingMarker[] = [
  { id: 'cam-1', type: 'camera', label: 'Camera 1 — Main Entrance', x: 24, y: 34, status: 'ok' },
  { id: 'cam-2', type: 'camera', label: 'Camera 4 — Atrium', x: 43, y: 62, status: 'ok' },
  { id: 'door-1', type: 'door', label: 'East Side Door', x: 57, y: 47, status: 'alert' },
  { id: 'door-2', type: 'door', label: 'Loading Dock', x: 62, y: 70, status: 'ok' },
  { id: 'person-1', type: 'person', label: 'Unidentified — Corridor B', x: 37, y: 28, status: 'alert' },
]

export const cameraShortcuts: CameraShortcut[] = [
  { id: 'c1', name: 'Main Entrance', live: true },
  { id: 'c2', name: 'East Hallway', live: true },
  { id: 'c3', name: 'West Hallway', live: true },
  { id: 'c4', name: 'Cafeteria', live: true },
  { id: 'c5', name: 'Gymnasium', live: true },
]

export const facilityStats: FacilityStat[] = [
  { label: 'Active Alerts', value: '1', tone: 'danger' },
  { label: 'Cameras Online', value: '22 / 24', tone: 'warn' },
  { label: 'Units Deployed', value: '3', tone: 'ok' },
  { label: 'Scan Fidelity', value: '98.4%', tone: 'neutral' },
]
