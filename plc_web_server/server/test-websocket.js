/**
 * Test WebSocket client
 * Usage: node test-websocket.js
 *
 * Connects to the backend WebSocket and prints all received messages.
 */
import WebSocket from 'ws'

const WS_URL = process.env.WS_URL || 'ws://localhost:8080/ws'

console.log(`Connecting to ${WS_URL}...`)

const ws = new WebSocket(WS_URL)

ws.on('open', () => {
  console.log('Connected to WebSocket server\n')
})

ws.on('message', (data) => {
  try {
    const payload = JSON.parse(data.toString())
    const time = new Date().toLocaleTimeString()

    if (payload.type === 'plc_data') {
      console.log(`[${time}] PLC Data:`)
      for (const [tag, value] of Object.entries(payload.data)) {
        console.log(`  ${tag} = ${value}`)
      }
      if (payload.errors) {
        console.log('  Errors:', payload.errors)
      }
      console.log()
    } else if (payload.type === 'status') {
      console.log(`[${time}] Status: ${payload.status}${payload.message ? ' - ' + payload.message : ''}`)
    } else {
      console.log(`[${time}] Unknown:`, payload)
    }
  } catch {
    console.log('Raw message:', data.toString())
  }
})

ws.on('close', () => {
  console.log('Disconnected from WebSocket server')
  process.exit(0)
})

ws.on('error', (error) => {
  console.error('WebSocket error:', error.message)
  process.exit(1)
})
