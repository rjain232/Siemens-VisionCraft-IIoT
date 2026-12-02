import logger from '../utils/logger.js'
import plcAuth from './plcAuth.js'
import jsonrpc, { jsonrpcBatch } from './plcClient.js'

/**
 * Browse all available PLC tags using PlcProgram.Browse.
 * Also browses into datablocks to discover their child variables.
 * Returns flat array of tag objects ready for reading.
 */
async function browseTags() {
  const token = plcAuth.getToken()
  if (!token) {
    throw new Error('Not authenticated with PLC')
  }

  const topLevel = await browseWithRetry({ mode: 'children' }, token)
  if (!Array.isArray(topLevel)) return []

  const directTags = topLevel.filter((tag) => tag.datatype !== 'datablock')
  const datablocks = topLevel.filter((tag) => tag.datatype === 'datablock' && !tag.read_only)

  // Browse children of each non-read-only datablock
  const dbTags = []
  for (const db of datablocks) {
    try {
      const children = await browseWithRetry(
        { var: `"${db.name}"`, mode: 'children' },
        plcAuth.getToken(),
      )

      if (Array.isArray(children)) {
        for (const child of children) {
          dbTags.push({
            ...child,
            // Use "DBName".varName format for reading
            name: `"${db.name}".${child.name}`,
            db: db.name,
          })
        }
      }
    } catch (error) {
      logger.warn('Failed to browse datablock', { db: db.name, error: error.message })
    }
  }

  const allTags = [...directTags, ...dbTags]

  logger.info('PLC tags discovered', {
    directTags: directTags.length,
    datablocks: datablocks.length,
    dbTags: dbTags.length,
    total: allTags.length,
    names: allTags.map((t) => t.name),
  })

  return allTags
}

async function browseWithRetry(params, token) {
  try {
    return await jsonrpc('PlcProgram.Browse', params, token)
  } catch (error) {
    if (plcAuth.isAuthError(error)) {
      logger.warn('PLC auth error during browse, re-authenticating')
      plcAuth.clearToken()
      await plcAuth.login()
      return await jsonrpc('PlcProgram.Browse', params, plcAuth.getToken())
    }
    throw error
  }
}

/**
 * Read all configured tags in one polling cycle using a single batch request.
 * All tag reads are sent in one HTTP call to avoid overwhelming the PLC.
 * Returns { data: { tagName: value }, errors: { tagName: message } }
 */
async function readAllTags(tags) {
  const token = plcAuth.getToken()
  if (!token) {
    throw new Error('Not authenticated with PLC')
  }

  // Build batch: one PlcProgram.Read per tag, all in a single HTTP request
  // DB tags already include quotes (e.g. "Test".IO_Field), direct tags need quoting
  const requests = tags.map((tag) => {
    const varName = tag.name.startsWith('"') ? tag.name : `"${tag.name}"`
    return {
      method: 'PlcProgram.Read',
      params: { var: varName },
    }
  })

  const data = {}
  const errors = {}

  let responses
  try {
    responses = await jsonrpcBatch(requests, token)
  } catch (error) {
    if (plcAuth.isAuthError(error)) {
      logger.warn('PLC auth error during batch read, re-authenticating')
      plcAuth.clearToken()
      await plcAuth.login()
      responses = await jsonrpcBatch(requests, plcAuth.getToken())
    } else {
      throw error
    }
  }

  // Check if all responses are "Permission denied" — token likely expired
  const allPermDenied = responses.every((r) => r.error && r.error.code === 2)
  if (allPermDenied) {
    logger.warn('All tags returned Permission denied, re-authenticating')
    plcAuth.clearToken()
    await plcAuth.login()
    responses = await jsonrpcBatch(requests, plcAuth.getToken())
  }

  for (let i = 0; i < tags.length; i++) {
    const tag = tags[i]
    const rpc = responses[i]

    if (rpc && rpc.error) {
      logger.error('Tag read error', { tag: tag.name, error: rpc.error.message })
      data[tag.name] = null
      errors[tag.name] = rpc.error.message || 'Unable to read PLC tag'
    } else if (rpc && rpc.result !== undefined) {
      data[tag.name] = rpc.result
    } else {
      data[tag.name] = null
      errors[tag.name] = 'No response from PLC'
    }
  }

  return { data, errors }
}

export default { browseTags, readAllTags }
