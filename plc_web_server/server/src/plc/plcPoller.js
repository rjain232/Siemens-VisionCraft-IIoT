import config from '../config/config.js'
import logger from '../utils/logger.js'
import plcAuth from './plcAuth.js'
import plcReader from './plcReader.js'

let pollTimer = null
let isRunning = false
let plcConnected = false
let activeTags = [] // Tags discovered from PLC or loaded from config

// Callback set by plcDataService to handle poll results
let onPollResult = null
let onStatusChange = null

function setCallbacks(pollResultCb, statusChangeCb) {
  onPollResult = pollResultCb
  onStatusChange = statusChangeCb
}

async function connectAndStart() {
  if (isRunning) return

  isRunning = true
  await attemptConnection()
}

async function attemptConnection() {
  try {
    await plcAuth.login()

    // Auto-discover tags from PLC via PlcProgram.Browse
    const browsedTags = await plcReader.browseTags()
    if (Array.isArray(browsedTags) && browsedTags.length > 0) {
      activeTags = browsedTags.map((tag) => ({
        name: tag.name || tag,
        type: tag.datatype || tag.type || 'UNKNOWN',
      }))
      logger.info('Using tags discovered from PLC', {
        tags: activeTags.map((t) => t.name),
      })
    } else {
      throw new Error('No tags discovered from PLC')
    }

    plcConnected = true
    if (onStatusChange) onStatusChange('connected')
    startPolling()
  } catch (error) {
    logger.error('PLC connection failed', { error: error.message })
    plcConnected = false
    if (onStatusChange) onStatusChange('plc_disconnected', 'Unable to communicate with PLC')
    scheduleReconnect()
  }
}

function startPolling() {
  stopPolling()
  logger.info('PLC polling started', { intervalMs: config.plc.pollIntervalMs })
  poll() // First poll immediately
  pollTimer = setInterval(poll, config.plc.pollIntervalMs)
}

function stopPolling() {
  if (pollTimer) {
    clearInterval(pollTimer)
    pollTimer = null
  }
}

async function poll() {
  try {
    const { data, errors } = await plcReader.readAllTags(activeTags)

    const payload = {
      type: 'plc_data',
      timestamp: new Date().toISOString(),
      data,
    }

    if (Object.keys(errors).length > 0) {
      payload.errors = errors
    }

    if (!plcConnected) {
      plcConnected = true
      if (onStatusChange) onStatusChange('connected')
    }

    if (onPollResult) onPollResult(payload)
  } catch (error) {
    logger.error('PLC polling error', { error: error.message })

    // If it's a connection-level failure, switch to reconnect mode
    if (isConnectionError(error)) {
      plcConnected = false
      stopPolling()
      if (onStatusChange) onStatusChange('plc_disconnected', 'Unable to communicate with PLC')
      scheduleReconnect()
    }
  }
}

function isConnectionError(error) {
  if (error.code === 'ECONNREFUSED') return true
  if (error.code === 'ECONNRESET') return true
  if (error.code === 'ETIMEDOUT') return true
  if (error.code === 'ENOTFOUND') return true
  if (error.code === 'ERR_BAD_RESPONSE') return true
  if (error.message && error.message.includes('timeout')) return true
  // Axios network errors
  if (error.code === 'ERR_NETWORK') return true
  return false
}

function scheduleReconnect() {
  logger.info('PLC reconnection scheduled', { intervalMs: config.plc.reconnectIntervalMs })
  if (onStatusChange) onStatusChange('reconnecting')

  setTimeout(async () => {
    logger.info('PLC reconnection attempt')
    plcAuth.clearToken()
    await attemptConnection()
  }, config.plc.reconnectIntervalMs)
}

function stop() {
  isRunning = false
  stopPolling()
  logger.info('PLC poller stopped')
}

function isPlcConnected() {
  return plcConnected
}

export default { connectAndStart, stop, setCallbacks, isPlcConnected }
