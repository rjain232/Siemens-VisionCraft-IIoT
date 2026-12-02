import { usePlc } from '../context/PlcContext'

export default function Analog() {
  const { plcData, errors } = usePlc()
  // Filter only numeric tags
  const numericTags = Object.entries(plcData).filter(
    ([, value]) => typeof value === 'number'
  )

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Analog Values</h2>
        <p className="text-sm text-gray-500 mt-1">Integer / Real tags — numeric values</p>
      </div>

      {numericTags.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          No analog tags available
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {numericTags.map(([name, value]) => {
            const hasError = !!errors[name]

            return (
              <div
                key={name}
                className={`bg-white border rounded-xl p-6 ${hasError ? 'border-red-300' : 'border-gray-200'}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    {name}
                  </span>
                  {hasError && (
                    <span className="text-red-500 text-xs">{errors[name]}</span>
                  )}
                </div>

                <p className="text-4xl font-bold text-gray-900">{value}</p>

                {/* Simple bar gauge */}
                <div className="mt-4 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(Math.abs(value) / 10, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-gray-400">0</span>
                  <span className="text-xs text-gray-400">1000</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
