# PLC Web Server — Backend

Node.js backend that bridges the Siemens S7-1500 Web API (JSON-RPC) with React frontend clients via WebSocket.

## Architecture

```
S7-1500 PLC ──HTTPS/JSON-RPC──> Node.js Backend ──WebSocket──> React HMI
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env` and fill in your PLC credentials:

```bash
cp .env.example .env
```

Edit `.env`:

```env
PLC_USERNAME=your_plc_user
PLC_PASSWORD=your_plc_password
```

3. Configure tags in `config/tags.json`. Add or remove tags as needed:

```json
{
  "tags": [
    { "name": "tag1", "type": "BOOL" },
    { "name": "tag9", "type": "INT" }
  ]
}
```

## Run

```bash
npm run dev
```

The server will:
- Login to the PLC
- Start polling configured tags every 1 second
- Start WebSocket server on `ws://localhost:8080/ws`
- Expose health endpoint at `http://localhost:8080/health`

## Test WebSocket

In a separate terminal:

```bash
npm run test:ws
```

This connects to the WebSocket and prints all received PLC data.

## Configuration

| Variable | Default | Description |
|---|---|---|
| `PLC_BASE_URL` | `https://10.188.142.91` | PLC address |
| `PLC_JSONRPC_PATH` | `/api/jsonrpc` | JSON-RPC endpoint path |
| `PLC_USERNAME` | | PLC login username |
| `PLC_PASSWORD` | | PLC login password |
| `PLC_POLL_INTERVAL_MS` | `1000` | Tag polling interval |
| `PLC_RECONNECT_INTERVAL_MS` | `5000` | Reconnect retry interval |
| `PORT` | `8080` | HTTP/WebSocket server port |
| `WS_PATH` | `/ws` | WebSocket endpoint path |
| `PLC_REJECT_UNAUTHORIZED` | `false` | TLS cert verification (set `true` in production) |

## TLS / Certificates

The PLC uses a self-signed certificate by default. `PLC_REJECT_UNAUTHORIZED=false` disables verification **only for the PLC HTTP client**, not globally. In production, import the PLC's CA certificate and set this to `true`.

## WebSocket Messages

**PLC Data** (sent every poll cycle):
```json
{
  "type": "plc_data",
  "timestamp": "2026-10-26T10:30:00.000Z",
  "data": { "tag1": true, "tag2": false, "tag9": 25, "tag12": 100 }
}
```

**Status updates**:
```json
{ "type": "status", "status": "connected" }
{ "type": "status", "status": "plc_disconnected", "message": "Unable to communicate with PLC" }
{ "type": "status", "status": "reconnecting" }
```
