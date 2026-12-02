import axios from 'axios'
import https from 'node:https'
import config from '../config/config.js'
import logger from '../utils/logger.js'

// Create a dedicated HTTPS agent for PLC communication only.
// This does NOT affect other HTTPS traffic in the process.
const plcHttpsAgent = new https.Agent({
  rejectUnauthorized: config.plc.rejectUnauthorized,
})

const client = axios.create({
  baseURL: config.plc.baseUrl,
  httpsAgent: plcHttpsAgent,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

let requestId = 0

function nextId() {
  requestId += 1
  return requestId
}

/**
 * Send a JSON-RPC request to the PLC Web API.
 * The PLC expects and returns an array of JSON-RPC messages.
 */
async function jsonrpc(method, params, token) {
  const body = [
    {
      jsonrpc: '2.0',
      method,
      params,
      id: nextId(),
    },
  ]

  const headers = {}
  if (token) {
    headers['X-Auth-Token'] = token
  }

  const response = await client.post(config.plc.jsonrpcPath, body, { headers })

  // PLC returns an array; extract the first result
  const result = response.data
  if (!Array.isArray(result) || result.length === 0) {
    throw new Error(`Unexpected PLC response format: ${JSON.stringify(result)}`)
  }

  const rpcResponse = result[0]

  if (rpcResponse.error) {
    const err = new Error(rpcResponse.error.message || 'JSON-RPC error')
    err.code = rpcResponse.error.code
    err.rpcError = rpcResponse.error
    throw err
  }

  return rpcResponse.result
}

/**
 * Send a batch of JSON-RPC requests in a single HTTP call.
 * The PLC supports receiving an array of multiple JSON-RPC messages.
 * Returns the full array of responses.
 */
async function jsonrpcBatch(requests, token) {
  const body = requests.map((req) => ({
    jsonrpc: '2.0',
    method: req.method,
    params: req.params,
    id: nextId(),
  }))

  const headers = {}
  if (token) {
    headers['X-Auth-Token'] = token
  }

  const response = await client.post(config.plc.jsonrpcPath, body, { headers })

  const result = response.data
  if (!Array.isArray(result)) {
    throw new Error(`Unexpected PLC response format: ${JSON.stringify(result)}`)
  }

  return result
}

export { jsonrpc as default, jsonrpcBatch }
