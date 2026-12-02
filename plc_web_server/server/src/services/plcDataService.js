import plcPoller from "../plc/plcPoller.js";
import wsServer from "../websocket/websocketServer.js";
import logger from "../utils/logger.js";

/**
 * Connects the PLC poller output to the WebSocket broadcast.
 * This service is the bridge between PLC data and frontend clients.
 */
function init() {
  plcPoller.setCallbacks(onPollResult, onStatusChange);
}

function onPollResult(payload) {
  logger.debug("Broadcasting PLC data to clients", {
    tags: Object.keys(payload.data).length,
    clients: wsServer.getClientCount(),
  });

  wsServer.broadcast(payload);
}

function onStatusChange(status, message) {
  logger.info("PLC status changed", { status, message });

  const payload = { type: "status", status };
  if (message) {
    payload.message = message;
  }

  wsServer.broadcast(payload);
}

export default { init };
