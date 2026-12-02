const LEVELS = { error: 0, warn: 1, info: 2, debug: 3 }
const currentLevel = LEVELS[process.env.LOG_LEVEL] ?? LEVELS.info

function formatTimestamp() {
  return new Date().toISOString()
}

function log(level, message, meta) {
  if (LEVELS[level] > currentLevel) return

  const entry = {
    timestamp: formatTimestamp(),
    level,
    message,
  }

  if (meta !== undefined) {
    entry.meta = meta
  }

  const line = JSON.stringify(entry)

  if (level === 'error') {
    console.error(line)
  } else if (level === 'warn') {
    console.warn(line)
  } else {
    console.log(line)
  }
}

const logger = {
  error: (msg, meta) => log('error', msg, meta),
  warn: (msg, meta) => log('warn', msg, meta),
  info: (msg, meta) => log('info', msg, meta),
  debug: (msg, meta) => log('debug', msg, meta),
}

export default logger
