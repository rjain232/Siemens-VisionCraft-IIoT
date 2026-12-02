import config from '../config/config.js'
import logger from '../utils/logger.js'
import jsonrpc from './plcClient.js'

// Authentication error codes from the PLC
const AUTH_ERROR_CODES = [2, -32401, -32403]

let currentToken = null

async function login() {
  logger.info('PLC login attempt')

  const result = await jsonrpc('Api.Login', {
    user: config.plc.username,
    password: config.plc.password,
  })

  if (!result || !result.token) {
    throw new Error('PLC login response missing token')
  }

  currentToken = result.token
  logger.info('PLC login successful')
  return currentToken
}

function getToken() {
  return currentToken
}

function clearToken() {
  currentToken = null
  logger.info('PLC token cleared')
}

function isAuthError(error) {
  if (error.code && AUTH_ERROR_CODES.includes(error.code)) return true
  if (error.response && error.response.status === 401) return true
  if (error.response && error.response.status === 403) return true
  return false
}

export default { login, getToken, clearToken, isAuthError }
