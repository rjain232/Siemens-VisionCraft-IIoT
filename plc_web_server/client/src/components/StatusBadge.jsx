const statusConfig = {
  connected: { label: 'Connected', color: 'bg-green-500' },
  connecting: { label: 'Connecting...', color: 'bg-yellow-500' },
  disconnected: { label: 'Disconnected', color: 'bg-red-500' },
  plc_disconnected: { label: 'PLC Offline', color: 'bg-red-500' },
  reconnecting: { label: 'Reconnecting...', color: 'bg-yellow-500' },
  error: { label: 'Error', color: 'bg-red-500' },
}

export default function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.error

  return (
    <div className="flex items-center gap-2">
      <span className={`w-2.5 h-2.5 rounded-full ${config.color} animate-pulse`} />
      <span className="text-sm text-gray-400">{config.label}</span>
    </div>
  )
}
