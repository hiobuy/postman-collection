# HIOBuy API for Postman

[![Run in Postman](https://run.pstmn.io/button.svg)](https://app.getpostman.com/run-collection/61121494-dadf1594-27a2-44aa-8276-f0c0f631412e?action=collection%2Ffork&source=rip_markdown&collection-url=entityId%3D61121494-dadf1594-27a2-44aa-8276-f0c0f631412e%26entityType%3Dcollection%26workspaceId%3D7f2f7009-d06a-41d3-bf91-bbb50ee0ef0f)

[Public workspace](https://www.postman.com/hiobuy-dev/hiobuy/overview) · [API reference](https://hiobuy.com/en/api-docs)

Check your app's permissions, discover AI tools, search 1688 and estimate international shipping in one Postman collection.

[Postman documentation](https://documenter.getpostman.com/view/61121494/2sBYPzXBA8) · [Download JSON](https://raw.githubusercontent.com/hiobuy/postman-collection/main/HIOBuy.postman_collection.json) · [Request guide](docs/requests.md) · [Developer Portal](https://developers.hiobuy.com) · [MCP clients](https://github.com/hiobuy/hiobuy-mcp-server)

## First request

1. Use **Run in Postman** to fork the public collection, or import [HIOBuy.postman_collection.json](HIOBuy.postman_collection.json) in Postman. You can also work with the [native collection files](postman/collections/HIOBuy).
2. Get a production API key for an approved application in the Developer Portal. Grant only the scopes you need.
3. Create a private Postman environment. Add `HIOBUY_API_KEY` as a local sensitive value, paste the raw key without the Bearer prefix and select the environment. Keep the shared value empty.
4. Send **Identify your app and permissions**. Verify the app and check `api_key.scopes` before using marketplace or logistics features.

| Folder | What you can do | Default |
| --- | --- | --- |
| 01 · Check access | Identify the app and inspect today's usage | Enabled with a key |
| 02 · Discover Agent API and MCP | Inspect the tool catalogs and MCP capabilities | Enabled with a key |
| 03 · Optional live examples | Search 1688, list shipping channels and estimate a parcel | Skipped |

To try the last three requests, set `HIOBUY_RUN_EXAMPLES` to the text `true` in your selected environment. They can consume quota and require additional permissions. Clear the variable after testing. None of these requests creates an order, initiates a payment or dispatches a shipment.

## Keep credentials private

Use a current Postman client with support for `pm.execution.skipRequest()`. Running this collection without a key skips the requests. Never commit a populated environment or share real account responses. The included examples use fictional data.

For a local check with the [Postman CLI](https://learning.postman.com/docs/postman-cli/postman-cli-overview/), run `postman collection lint postman/collections/HIOBuy`.

## Publishing updates

Edit [HIOBuy.postman_collection.json](HIOBuy.postman_collection.json) first. It is the source for the public collection. Keep the native YAML export in sync when editing requests. Edits made in Postman do not flow back into GitHub.

Run `node --test scripts/sync-postman.test.mjs` with Node.js 24. Pull requests run the tests without a key. On changes to the JSON, sync script or workflow on `main`, [GitHub Actions](https://github.com/hiobuy/postman-collection/actions/workflows/sync-postman.yml) reads the existing collection, updates it in place and verifies the published requests. Use **Run workflow** on `main` to republish.

The repository secret `POSTMAN_API_KEY` must have edit access to this collection. The workflow never needs a HIOBuy business key. Keep sibling names unique. To rename a folder, request or example, include its current Postman `id` in the JSON. Unmatched remote items stop publication to prevent accidental deletion.
