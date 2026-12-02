import 'dotenv/config'
import http from 'node:http'
import config from './config/config.js'
import plcPoller from './plc/plcPoller.js'
import plcDataService from './services/plcDataService.js'
import logger from './utils/logger.js'
import wsServer from './websocket/websocketServer.js'

// Simple HTTP server for health endpoint
const httpServer = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/health') {
    const body = JSON.stringify({
      status: 'ok',
      plc: plcPoller.isPlcConnected() ? 'connected' : 'disconnected',
      clients: wsServer.getClientCount(),
    })
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(body)
    return
  }

  res.writeHead(404)
  res.end('Not found')
})

// Initialize WebSocket on the same HTTP server
wsServer.init(httpServer)

// Wire PLC poller output -> WebSocket broadcast
plcDataService.init()

// Start HTTP + WebSocket server
httpServer.listen(config.server.port, () => {
  logger.info(`Server listening on port ${config.server.port}`)
  logger.info(`WebSocket endpoint: ws://localhost:${config.server.port}${config.server.wsPath}`)
  logger.info(`Health endpoint: http://localhost:${config.server.port}/health`)

  // Start PLC connection and polling
  plcPoller.connectAndStart()
})

// Graceful shutdown
process.on('SIGINT', () => {
  logger.info('Shutting down...')
  plcPoller.stop()
  httpServer.close()
  process.exit(0)
})

process.on('SIGTERM', () => {
  logger.info('Shutting down...')
  plcPoller.stop()
  httpServer.close()
  process.exit(0)
})
