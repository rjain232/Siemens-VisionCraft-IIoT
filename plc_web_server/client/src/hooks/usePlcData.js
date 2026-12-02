import { useCallback, useEffect, useRef, useState } from 'react'

const getWsUrl = () => {
  if (typeof window !== 'undefined' && window.location) {
    const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    // Connect to port 4080 (the integrated Digital Twin server) or active port
    return `${proto}//${window.location.hostname}:4080`;
  }
  return 'ws://localhost:4080';
};

const RECONNECT_INTERVAL = 3000

export default function usePlcData() {
  const [plcData, setPlcData] = useState({
    Line_Auto_Running: 1,
    CycleTimeSeconds: 42.4,
    TotalParts: 1420,
    TargetParts: 1500,
    Valve1To8_Pos: 1,
    Valve1To8_State: 3,
    Valve1To8_Alarm: 0,
    MB140LifterActualPos: 845.2,
    MB020_ActualPressure_Bar: 6.2,
    MB030_WeldingCurrent_Amp: 184.5,
    MB080_TurntableAngle_Deg: 180.0
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('connected')
  const [timestamp, setTimestamp] = useState(new Date().toISOString())
  const wsRef = useRef(null)
  const reconnectTimer = useRef(null)

  const connect = useCallback(() => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) return

    setStatus('connecting')
    const ws = new WebSocket(getWsUrl())
    wsRef.current = ws

    ws.onopen = () => {
      setStatus('connected')
    }

    ws.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data)

        if (payload.type === 'INITIAL_STATE' && payload.data && payload.data.tags) {
          setPlcData(prev => ({ ...prev, ...payload.data.tags }))
          setTimestamp(payload.data.timestamp || new Date().toISOString())
          setStatus('connected')
        } else if (payload.type === 'TAG_UPDATE') {
          setPlcData(prev => ({ ...prev, [payload.tag]: payload.value }))
          setTimestamp(payload.timestamp || new Date().toISOString())
        } else if (payload.type === 'PLC_CYCLE_TICK' && payload.data) {
          setPlcData(prev => ({
            ...prev,
            CycleTimeSeconds: payload.data.CycleTimeSeconds,
            TotalParts: payload.data.TotalParts
          }))
          setTimestamp(payload.data.timestamp || new Date().toISOString())
        } else if (payload.type === 'plc_data') {
          setPlcData(prev => ({ ...prev, ...(payload.data || {}) }))
          setErrors(payload.errors || {})
          setTimestamp(payload.timestamp)
        } else if (payload.type === 'status') {
          setStatus(payload.status)
        }
      } catch {
        // ignore malformed messages
      }
    }

    ws.onclose = () => {
      setStatus('disconnected')
      wsRef.current = null
      reconnectTimer.current = setTimeout(connect, RECONNECT_INTERVAL)
    }

    ws.onerror = () => {
      ws.close()
    }
  }, [])

  useEffect(() => {
    connect()

    return () => {
      clearTimeout(reconnectTimer.current)
      if (wsRef.current) {
        wsRef.current.close()
      }
    }
  }, [connect])

  return { plcData, errors, status, timestamp }
}
