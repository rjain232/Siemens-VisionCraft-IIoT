import { createContext, useContext } from 'react'
import usePlcData from '../hooks/usePlcData'

const PlcContext = createContext(null)

export function PlcProvider({ children }) {
  const plc = usePlcData()

  return (
    <PlcContext.Provider value={plc}>
      {children}
    </PlcContext.Provider>
  )
}

export function usePlc() {
  const context = useContext(PlcContext)
  if (!context) {
    throw new Error('usePlc must be used within PlcProvider')
  }
  return context
}
