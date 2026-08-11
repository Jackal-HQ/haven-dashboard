import TopBar from './components/TopBar'
import Sidebar from './components/Sidebar'
import BuildingView from './components/BuildingView'
import CameraShortcuts from './components/CameraShortcuts'
import ActionBar from './components/ActionBar'
import StatusBar from './components/StatusBar'

export default function App() {
  return (
    <div className="flex flex-col h-screen bg-bg text-white overflow-hidden">
      <TopBar />

      <div className="flex flex-1 min-h-0">
        <Sidebar />

        <main className="flex flex-col flex-1 min-h-0 gap-4 p-4">
          {/* Central 3D building view (Unreal pixel stream) */}
          <BuildingView />

          {/* Camera shortcuts + primary action */}
          <CameraShortcuts />
          <ActionBar />
        </main>
      </div>

      <StatusBar />
    </div>
  )
}
