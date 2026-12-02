import StatusBadge from '../components/StatusBadge'
import { usePlc } from '../context/PlcContext'

export default function MainLayout({ children }) {
  const { status, timestamp } = usePlc()

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gray-900 text-white px-8 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold">PLC HMI</h1>
          <p className="text-xs text-gray-400">S7-1500 Web Server</p>
        </div>
        <div className="flex items-center gap-4">
          {timestamp && (
            <span className="text-xs text-gray-400">
              Last update: {new Date(timestamp).toLocaleTimeString()}
            </span>
          )}
          <StatusBadge status={status} />
        </div>
      </header>

      <main className="p-8">
        {children}
      </main>
    </div>
  )
}
