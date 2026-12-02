const config = {
  plc: {
    baseUrl: process.env.PLC_BASE_URL || 'https://10.188.142.91',
    jsonrpcPath: process.env.PLC_JSONRPC_PATH || '/api/jsonrpc',
    username: process.env.PLC_USERNAME || '',
    password: process.env.PLC_PASSWORD || '',
    pollIntervalMs: parseInt(process.env.PLC_POLL_INTERVAL_MS, 10) || 1000,
    reconnectIntervalMs: parseInt(process.env.PLC_RECONNECT_INTERVAL_MS, 10) || 5000,
    rejectUnauthorized: process.env.PLC_REJECT_UNAUTHORIZED === 'true',
  },

  server: {
    port: parseInt(process.env.PORT, 10) || 8080,
    wsPath: process.env.WS_PATH || '/ws',
  },
}

export default config
