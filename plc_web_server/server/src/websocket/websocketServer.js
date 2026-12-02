import { WebSocketServer } from 'ws'
import config from '../config/config.js'
import logger from '../utils/logger.js'

let wss = null
const clients = new Set()

function init(httpServer) {
  wss = new WebSocketServer({
    server: httpServer,
    path: config.server.wsPath,
  })

  wss.on('connection', (ws, req) => {
    const clientIp = req.socket.remoteAddress
    clients.add(ws)
    logger.info('WebSocket client connected', { clientIp, totalClients: clients.size })

    // Send current connection status to the new client
    sendToClient(ws, { type: 'status', status: 'connected' })

    ws.on('close', () => {
      clients.delete(ws)
      logger.info('WebSocket client disconnected', { clientIp, totalClients: clients.size })
    })

    ws.on('error', (error) => {
      logger.error('WebSocket client error', { clientIp, error: error.message })
      clients.delete(ws)
    })
  })

  logger.info('WebSocket server initialized', { path: config.server.wsPath })
}

function broadcast(payload) {
  const message = JSON.stringify(payload)

  for (const client of clients) {
    if (client.readyState === 1) { // WebSocket.OPEN
      client.send(message)
    }
  }
}

function sendToClient(ws, payload) {
  if (ws.readyState === 1) {
    ws.send(JSON.stringify(payload))
  }
}

function getClientCount() {
  return clients.size
}

export default { init, broadcast, getClientCount }
