# HIOBuy API quickstart

[Postman documentation](https://documenter.getpostman.com/view/61121494/2sBYPzXBA8) · [Setup and authentication](../README.md) · [Download JSON](../HIOBuy.postman_collection.json)

See the [full request index](requests.md) for the rest of the collection. These eight getting-started requests use `https://api.hiobuy.com`. Postman supplies the Authorization header from the selected environment. The examples below contain no live account data.

## 01 - Check access

Start here. Both calls use zero marketplace quota units. They show metadata for the application associated with the selected API key.

### Identify your app and permissions

`GET /v1/app`

Check which application owns the current API key. `app.authorized_channels` reports connected marketplaces. Review `api_key.scopes` before enabling live requests. This lookup requires no extra operation scope.

<details>
<summary>Illustrative HTTP 200 response</summary>

```json
{
  "app": {
    "id": "app_example",
    "name": "Example store",
    "fulfillment_mode": "warehouse",
    "procurement_mode": "warehouse",
    "authorized_channels": [
      "1688"
    ],
    "last_used_at": null
  },
  "api_key": {
    "environment": "production",
    "scopes": [
      "product:search",
      "warehouse:read"
    ],
    "last_used_at": null
  },
  "request_id": "req_example"
}
```

</details>

### Check daily usage

`GET /v1/usage/today`

Read approximate usage across all production keys for this app since midnight UTC. `summary.billable_units` measures weighted API usage and can differ from `summary.total_requests`. Recent requests may take time to appear.

<details>
<summary>Illustrative HTTP 200 response</summary>

```json
{
  "app_id": "app_example",
  "environment": "production",
  "date": "2026-10-18",
  "timezone": "UTC",
  "generated_at": "2026-10-18T12:00:00.000Z",
  "resets_at": "2026-10-19T00:00:00.000Z",
  "approximate": true,
  "summary": {
    "total_requests": 100,
    "success_count": 95,
    "error_count": 5,
    "success_rate": 0.95,
    "error_rate": 0.05,
    "avg_latency_ms": 2400,
    "billable_units": 140
  },
  "request_id": "req_example"
}
```

</details>

## 02 - Discover Agent API and MCP

Compare the HTTP Agent API with the same tools over MCP. These requests inspect the catalog without executing tools. The available tools depend on app configuration and scopes.

### List Agent API tools

`GET /ai/v1/tools`

List tool IDs, descriptions and input schemas. Use this catalog to decide which tools your agent can call. An empty list can indicate missing scopes.

### Discover MCP capabilities

`POST /mcp`

Discover the server identity, supported versions and capabilities using the stateless MCP revision `2026-07-28`. The `Mcp-Method` header must match the JSON-RPC method. Expect a JSON object or a server-sent event containing JSON.

```http
Accept: application/json, text/event-stream
Content-Type: application/json
MCP-Protocol-Version: 2026-07-28
Mcp-Method: server/discover
```

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "server/discover",
  "params": {
    "_meta": {
      "io.modelcontextprotocol/protocolVersion": "2026-07-28",
      "io.modelcontextprotocol/clientCapabilities": {}
    }
  }
}
```

<details>
<summary>Illustrative HTTP 200 response</summary>

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "supportedVersions": [
      "2026-07-28",
      "2025-11-25",
      "2025-06-18",
      "2025-03-26",
      "2024-11-05"
    ],
    "capabilities": {
      "tools": {},
      "prompts": {},
      "resources": {}
    },
    "_meta": {
      "io.modelcontextprotocol/serverInfo": {
        "name": "hiobuy-agent",
        "version": "1.0.0"
      }
    },
    "resultType": "complete",
    "ttlMs": 0,
    "cacheScope": "private"
  }
}
```

</details>

### List MCP tools

`POST /mcp`

Retrieve the tools visible to your key. Compare `result.tools[].name` with the Agent API tool IDs. This example uses the same per-request metadata as discovery and requires no session.

```http
Accept: application/json, text/event-stream
Content-Type: application/json
MCP-Protocol-Version: 2026-07-28
Mcp-Method: tools/list
```

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/list",
  "params": {
    "_meta": {
      "io.modelcontextprotocol/protocolVersion": "2026-07-28",
      "io.modelcontextprotocol/clientCapabilities": {}
    }
  }
}
```

## 03 - Optional live examples

Live, read-only examples. Set `HIOBUY_RUN_EXAMPLES` to `true` in your private environment before sending. These calls can use plan quota. Remove the variable when finished.

### Search 1688 for phone cases

`POST /v1/products/search`

Search 1688 for five matching products. Requires `product:search` and applicable channel access. Edit `keyword`, `page` and `page_size` to change the results. This live query can consume quota.

```http
Accept: application/json
Content-Type: application/json
```

```json
{
  "channel": "1688",
  "keyword": "phone case",
  "page": 1,
  "page_size": 5,
  "language": "en"
}
```

### List shipping channels to the US

`GET /v1/fulfillment/shipping/channels?country_code=US`

List the shipping channels for a US destination. Change `country_code` to a two-letter destination code. Requires a connected warehouse and `warehouse:read` or `shipment:create`. Reference rates do not guarantee a final price.

### Estimate shipping for a 2 kg parcel

`POST /v1/fulfillment/shipping/quotes`

Estimate a 2 kg parcel measuring 30 × 20 × 10 cm for US ZIP code 90001. Requires a connected warehouse and `shipment:create`. Inspect `warnings` and `completeness`. Amounts in `CNY_minor` are hundredths of a yuan. A missing total means the quote is incomplete. Warehouse measurement and review determine the final amount.

```http
Accept: application/json
Content-Type: application/json
```

```json
{
  "destination": {
    "country_code": "US",
    "postal_code": "90001"
  },
  "weight_kg": 2,
  "length_cm": 30,
  "width_cm": 20,
  "height_cm": 10
}
```


## Troubleshooting

- **Skipped** — Check the selected environment and local variable names. Use a current version of Postman that supports `pm.execution.skipRequest()`.
- **401** — Check the key and remove any duplicate Bearer prefix.
- **403** — Check the app, granted scopes, marketplace authorization and warehouse connection.
- **429** — Check usage and rate limits before retrying.

[GitHub download](https://github.com/hiobuy/postman-collection) · [MCP setup](https://github.com/hiobuy/hiobuy-mcp-server)
