# HIOBuy request index

[Run in Postman](https://app.getpostman.com/run-collection/61121494-dadf1594-27a2-44aa-8276-f0c0f631412e?action=collection%2Ffork&source=rip_markdown&collection-url=entityId%3D61121494-dadf1594-27a2-44aa-8276-f0c0f631412e%26entityType%3Dcollection%26workspaceId%3D7f2f7009-d06a-41d3-bf91-bbb50ee0ef0f) · [Setup](../README.md) · [API reference](https://hiobuy.com/en/api-docs) · [Published examples](https://documenter.getpostman.com/view/61121494/2sBYPzXBA8)

Find a method or a path below. The request name matches the item in Postman. Scope checks apply in addition to app activation, channel permissions and quota.

Folders 04–20 require `HIOBUY_RUN_REQUEST` to match the exact request name. The guard runs before the request. A live action can change account data, send a message, spend credits or move funds. Clear the variable after use.

## Common workflows

1. **Find and price a product.** Search in 03, copy an item ID into 04, select a SKU and calculate domestic freight.
2. **Buy from a supplier.** Preview in 09. Verify the seller, lines and total before creating an order. Use the same external ID to resolve a timeout. Read the order before any payment.
3. **Ship internationally.** Review packages in 13. Check channels and quotes in 03, then use 14 for the shipment and tracking.
4. **Request a quote.** Check supplier access in 17 and open a conversation. Use 18 to submit the requirement and review a quotation version.
5. **Estimate AI costs.** Discover your account in 16. Store its shop value as `shop_domain` and estimate credit use before processing a job.

## 01 - Check access

Start here. Both calls use zero marketplace quota units. They show metadata for the application associated with the selected API key.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [Identify your app and permissions](https://hiobuy.com/en/api-docs/authentication) | `GET /v1/app` | App key | With key |
| [Check daily usage](https://hiobuy.com/en/api-docs/rate-limits) | `GET /v1/usage/today` | App key | With key |

## 02 - Discover Agent API and MCP

Compare the HTTP Agent API with the same tools over MCP. These requests inspect the catalog without executing tools. The available tools depend on app configuration and scopes.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [List Agent API tools](https://hiobuy.com/en/api-docs/agent-api) | `GET /ai/v1/tools` | See guide | With key |
| [Discover MCP capabilities](https://hiobuy.com/en/api-docs/agent-api) | `POST /mcp` | See guide | With key |
| [List MCP tools](https://hiobuy.com/en/api-docs/agent-api) | `POST /mcp` | See guide | With key |

## 03 - Optional live examples

Live, read-only examples. Set `HIOBUY_RUN_EXAMPLES` to `true` in your private environment before sending. These calls can use plan quota. Remove the variable when finished.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [Search 1688 for phone cases](https://hiobuy.com/en/api-docs/product-search) | `POST /v1/products/search` | `product:search` | Optional |
| [List shipping channels to the US](https://hiobuy.com/en/api-docs/fulfillment-shipping-channels) | `GET /v1/fulfillment/shipping/channels` | See guide | Optional |
| [Estimate shipping for a 2 kg parcel](https://hiobuy.com/en/api-docs/fulfillment-freight-estimate) | `POST /v1/fulfillment/shipping/quotes` | `shipment:create` | Optional |

## 04 - Products and images

Start with a keyword or a product URL. Copy a returned item ID into detail, then select a variant. Keep image IDs on the same marketplace.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [List enabled sales channels](https://hiobuy.com/en/api-docs/products) | `GET /v1/products/channels` | `product:parse` | Opt in |
| [Parse a marketplace URL](https://hiobuy.com/en/api-docs/product-parse) | `POST /v1/products/parse` | `product:parse` | Opt in |
| [Get product details](https://hiobuy.com/en/api-docs/product-detail) | `POST /v1/products/detail` | `product:detail` | Opt in |
| [Upload a product image](https://hiobuy.com/en/api-docs/product-upload-image) | `POST /v1/products/upload-image` | `product:search` | Live action |
| [Search by uploaded image](https://hiobuy.com/en/api-docs/product-image-search) | `POST /v1/products/search-by-image` | `product:search` | Opt in |
| [Find products by seller](https://hiobuy.com/en/api-docs/product-advanced) | `POST /v1/products/seller/search` | `product:search` | Opt in |
| [Find similar Taobao items](https://hiobuy.com/en/api-docs/product-advanced) | `POST /v1/products/similar` | `product:search` | Opt in |
| [Estimate domestic freight](https://hiobuy.com/en/api-docs/product-advanced) | `POST /v1/products/freight/estimate` | `product:detail` | Opt in |
| [Calculate freight for selected SKUs](https://hiobuy.com/en/api-docs/product-freight-template) | `POST /v1/products/freight/template` | `product:detail` | Opt in |

## 05 - 1688 catalog

Use a category ID to explore attributes. For bulk catalog access, request a pool total before pulling pages with its task ID.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [List child categories](https://hiobuy.com/en/api-docs/product-1688-categories) | `POST /v1/products/categories/get` | `product:search` | Opt in |
| [Get a category by ID](https://hiobuy.com/en/api-docs/product-1688-categories) | `POST /v1/products/categories/get-by-id` | `product:search` | Opt in |
| [Get leaf category attributes](https://hiobuy.com/en/api-docs/product-1688-categories) | `POST /v1/products/categories/attributes` | `product:search` | Opt in |
| [Search for categories](https://hiobuy.com/en/api-docs/product-1688-categories) | `POST /v1/products/categories/search` | `product:search` | Opt in |
| [Get popular category keywords](https://hiobuy.com/en/api-docs/products) | `POST /v1/products/top-keywords` | `product:search` | Opt in |
| [Get ranked products](https://hiobuy.com/en/api-docs/product-advanced) | `POST /v1/products/top-list` | `product:search` | Opt in |
| [Get daily sales trends](https://hiobuy.com/en/api-docs/product-advanced) | `POST /v1/products/daily-sales-trend` | `product:search` | Opt in |
| [Start a product pool task](https://hiobuy.com/en/api-docs/products) | `POST /v1/products/pool/total` | `product:search` | Live action |
| [Read a product pool page](https://hiobuy.com/en/api-docs/products) | `POST /v1/products/pool/pull` | `product:search` | Opt in |

## 06 - 1688 account tools

Use only with authorized customer data and the required marketplace permissions. Never save personal information in a public fork.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [Convert a login ID to an OpenUID](https://hiobuy.com/en/api-docs/products) | `POST /v1/accounts/openuid/encrypt` | `order:read` | Opt in |
| [Get a Wangwang nickname](https://hiobuy.com/en/api-docs/products) | `POST /v1/accounts/openuid/wangwang-nick` | `order:read` | Opt in |
| [Get a Wangwang chat URL](https://hiobuy.com/en/api-docs/products) | `POST /v1/accounts/openuid/wangwang-url` | `order:read` | Opt in |
| [Register a cross-border member](https://hiobuy.com/en/api-docs/products) | `POST /v1/accounts/1688/register` | `order:create` | Live action |

## 07 - Taobao catalog

Use the Taobao identifiers returned by search. Theme dimensions provide the token for ranked items. Taobao requires an eligible paid plan.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [Check items in bulk](https://hiobuy.com/en/api-docs/products) | `POST /v1/products/batch-check` | `product:detail` | Opt in |
| [List theme dimensions](https://hiobuy.com/en/api-docs/products) | `POST /v1/products/themes/dimensions` | `product:search` | Opt in |
| [List ranked theme items](https://hiobuy.com/en/api-docs/products) | `POST /v1/products/themes/items` | `product:search` | Opt in |
| [List modified products](https://hiobuy.com/en/api-docs/products) | `POST /v1/products/spus/list` | `product:search` | Opt in |
| [Estimate freight for multiple items](https://hiobuy.com/en/api-docs/products) | `POST /v1/products/freight/batch-mp` | `product:detail` | Opt in |

## 08 - POIZON catalog and cart

Start with an SPU, list SKUs and check a bid before adding a cart line. Cart changes affect your trading account.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [List product SKUs](https://hiobuy.com/en/api-docs/poizon) | `POST /v1/products/poizon/sku-list` | `product:search` | Opt in |
| [Read SKU details](https://hiobuy.com/en/api-docs/poizon) | `POST /v1/products/poizon/sku-detail` | `product:detail` | Opt in |
| [Get SPU bid prices](https://hiobuy.com/en/api-docs/poizon) | `POST /v1/products/poizon/spu-bid-price` | `product:search` | Opt in |
| [Get SKU bid prices](https://hiobuy.com/en/api-docs/poizon) | `POST /v1/products/poizon/sku-bid-price` | `product:detail` | Opt in |
| [Check the prepayment balance](https://hiobuy.com/en/api-docs/poizon) | `POST /v1/orders/poizon/prepayment/balance` | `order:read` | Opt in |
| [Add items to the distribution cart](https://hiobuy.com/en/api-docs/poizon) | `POST /v1/orders/poizon/cart/distribution` | `order:create` | Live action |

## 09 - Purchase orders

Preview one seller at a time. Compare totals, preserve your external order ID and look up the order before retrying an uncertain creation or payment.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [Preview a purchase](https://hiobuy.com/en/api-docs/order-preview) | `POST /v1/orders/preview` | `order:create` | Opt in |
| [Create a purchase order](https://hiobuy.com/en/api-docs/order-create) | `POST /v1/orders/create` | `order:create` | Live action |
| [Create a manual order](https://hiobuy.com/en/api-docs/order-manual) | `POST /v1/orders/manual` | `order:create` | Live action |
| [Find an order by ID](https://hiobuy.com/en/api-docs/order-detail) | `POST /v1/orders/detail` | `order:read` | Opt in |
| [List purchase orders](https://hiobuy.com/en/api-docs/order-detail) | `POST /v1/orders/list` | `order:read` | Opt in |
| [Query purchases](https://hiobuy.com/en/api-docs/order-detail) | `POST /v1/orders/purchase/query` | `order:read` | Opt in |
| [Check payment methods](https://hiobuy.com/en/api-docs/order-payment-methods) | `POST /v1/orders/payment-methods` | `order:read` | Opt in |
| [Get a 1688 payment link](https://hiobuy.com/en/api-docs/order-payment-link) | `POST /v1/orders/payment-link` | `order:create` | Live action |
| [Pay a purchase order](https://hiobuy.com/en/api-docs/order-pay) | `POST /v1/orders/pay` | `order:create` | Live action |
| [Cancel a purchase order](https://hiobuy.com/en/api-docs/order-cancel) | `POST /v1/orders/cancel` | `order:create` | Live action |
| [Track domestic delivery](https://hiobuy.com/en/api-docs/order-logistics-trace) | `POST /v1/orders/logistics/trace` | `order:read`, `tracking:read` | Opt in |

## 10 - 1688 orders

Use these shortcuts for a single 1688 seller. Save the order ID and check supported payment methods before paying.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [1688 order preview](https://hiobuy.com/en/api-docs/order-preview) | `POST /v1/orders/1688/preview` | `order:create` | Opt in |
| [1688 order creation](https://hiobuy.com/en/api-docs/order-create) | `POST /v1/orders/1688/create` | `order:create` | Live action |
| [1688 order detail](https://hiobuy.com/en/api-docs/order-detail) | `POST /v1/orders/1688/detail` | `order:read` | Opt in |
| [1688 payment methods](https://hiobuy.com/en/api-docs/order-payment-methods) | `POST /v1/orders/1688/payment-methods` | `order:read` | Opt in |
| [1688 checkout link](https://hiobuy.com/en/api-docs/order-payment-link) | `POST /v1/orders/1688/payment-link` | `order:create` | Live action |
| [1688 order payment](https://hiobuy.com/en/api-docs/order-pay) | `POST /v1/orders/1688/pay` | `order:create` | Live action |
| [1688 order cancellation](https://hiobuy.com/en/api-docs/order-cancel) | `POST /v1/orders/1688/cancel` | `order:create` | Live action |
| [1688 delivery tracking](https://hiobuy.com/en/api-docs/order-logistics-trace) | `POST /v1/orders/1688/logistics/trace` | `order:read`, `tracking:read` | Opt in |
| [Get carrier and waybill details](https://hiobuy.com/en/api-docs/order-logistics-trace) | `POST /v1/orders/logistics/info` | `order:read` | Opt in |
| [Update an order memo](https://hiobuy.com/en/api-docs/orders) | `POST /v1/orders/memo` | `order:create` | Live action |
| [Parse a delivery address](https://hiobuy.com/en/api-docs/orders) | `POST /v1/orders/address/parse` | `order:create` | Opt in |
| [Update the delivery address](https://hiobuy.com/en/api-docs/orders) | `POST /v1/orders/address/update` | `order:create` | Live action |

## 11 - Taobao orders

Use the identifiers returned by the Taobao preview for creation. Verify status in detail before attempting payment or cancellation.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [Taobao order preview](https://hiobuy.com/en/api-docs/order-preview) | `POST /v1/orders/taobao/preview` | `order:create` | Opt in |
| [Taobao order creation](https://hiobuy.com/en/api-docs/order-create) | `POST /v1/orders/taobao/create` | `order:create` | Live action |
| [Taobao order detail](https://hiobuy.com/en/api-docs/order-detail) | `POST /v1/orders/taobao/detail` | `order:read` | Opt in |
| [Taobao order payment](https://hiobuy.com/en/api-docs/order-pay) | `POST /v1/orders/taobao/pay` | `order:create` | Live action |
| [Taobao order cancellation](https://hiobuy.com/en/api-docs/order-cancel) | `POST /v1/orders/taobao/cancel` | `order:create` | Live action |
| [Taobao delivery tracking](https://hiobuy.com/en/api-docs/order-logistics-trace) | `POST /v1/orders/taobao/logistics/trace` | `order:read`, `tracking:read` | Opt in |

## 12 - POIZON orders

Use a single SKU line. Preview first and keep the same product, variant and quantity when creating the order.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [POIZON order preview](https://hiobuy.com/en/api-docs/order-preview) | `POST /v1/orders/poizon/preview` | `order:create` | Opt in |
| [POIZON order creation](https://hiobuy.com/en/api-docs/order-create) | `POST /v1/orders/poizon/create` | `order:create` | Live action |
| [POIZON order detail](https://hiobuy.com/en/api-docs/order-detail) | `POST /v1/orders/poizon/detail` | `order:read` | Opt in |
| [POIZON order payment](https://hiobuy.com/en/api-docs/order-pay) | `POST /v1/orders/poizon/pay` | `order:create` | Live action |
| [POIZON order cancellation](https://hiobuy.com/en/api-docs/order-cancel) | `POST /v1/orders/poizon/cancel` | `order:create` | Live action |
| [POIZON delivery tracking](https://hiobuy.com/en/api-docs/order-logistics-trace) | `POST /v1/orders/poizon/logistics/trace` | `order:read`, `tracking:read` | Opt in |

## 13 - Warehouse and packages

Choose a receiving location, register inbound tracking and review the resulting package. Claim only parcels that belong to your account.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [List warehouse locations](https://hiobuy.com/en/api-docs/fulfillment-locations) | `GET /v1/fulfillment/locations` | `warehouse:read` | Opt in |
| [Register an inbound parcel](https://hiobuy.com/en/api-docs/fulfillment-inbounds) | `POST /v1/fulfillment/inbounds/create` | `shipment:create` | Live action |
| [List warehouse packages](https://hiobuy.com/en/api-docs/fulfillment-packages) | `GET /v1/fulfillment/packages` | `warehouse:read` | Opt in |
| [Get a package](https://hiobuy.com/en/api-docs/fulfillment-packages) | `GET /v1/fulfillment/packages/{package_id}` | `warehouse:read` | Opt in |
| [Track a package](https://hiobuy.com/en/api-docs/fulfillment-packages) | `GET /v1/fulfillment/packages/{package_id}/tracking` | `warehouse:read` | Opt in |
| [Cancel an inbound notice](https://hiobuy.com/en/api-docs/fulfillment-inbounds) | `DELETE /v1/fulfillment/inbounds/{package_id}` | `shipment:create` | Live action |
| [Find unclaimed parcels](https://hiobuy.com/en/api-docs/fulfillment-packages) | `GET /v1/fulfillment/unclaimed-packages` | `warehouse:read` | Opt in |
| [Claim a parcel](https://hiobuy.com/en/api-docs/fulfillment-packages) | `POST /v1/fulfillment/unclaimed-packages/claim` | `shipment:create` | Live action |
| [List value-added services](https://hiobuy.com/en/api-docs/fulfillment-value-added-services) | `GET /v1/fulfillment/value-added-services` | `warehouse:read` | Opt in |

## 14 - International shipping

Use the quotes and channels examples in folder 03 first. Use an eligible received parcel and an active channel for shipment creation. Review exact charges before payment.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [Get a shipping channel](https://hiobuy.com/en/api-docs/fulfillment-shipping-channels) | `GET /v1/fulfillment/shipping/channels/{shipping_channel_code}` | See guide | Opt in |
| [List parcel item attributes](https://hiobuy.com/en/api-docs/fulfillment-shipments) | `GET /v1/fulfillment/shipments/item-attributes` | `warehouse:read` | Opt in |
| [List services for shipments](https://hiobuy.com/en/api-docs/fulfillment-shipments) | `POST /v1/fulfillment/shipments/services` | `warehouse:read` | Opt in |
| [Create an international shipment](https://hiobuy.com/en/api-docs/fulfillment-shipments) | `POST /v1/fulfillment/shipments/create` | `shipment:create` | Live action |
| [List shipments](https://hiobuy.com/en/api-docs/fulfillment-shipments) | `GET /v1/fulfillment/shipments` | `warehouse:read` | Opt in |
| [Get a shipment](https://hiobuy.com/en/api-docs/fulfillment-shipments) | `GET /v1/fulfillment/shipments/{shipment_id}` | `warehouse:read` | Opt in |
| [Pay shipment charges](https://hiobuy.com/en/api-docs/fulfillment-shipments) | `POST /v1/fulfillment/shipments/{shipment_id}/pay` | `shipment:create` | Live action |
| [Track a shipment](https://hiobuy.com/en/api-docs/fulfillment-tracking) | `GET /v1/fulfillment/shipments/{shipment_id}/tracking` | `tracking:read` | Opt in |
| [Look up a tracking number](https://hiobuy.com/en/api-docs/fulfillment-tracking) | `GET /v1/fulfillment/tracking` | `tracking:read` | Opt in |
| [Cancel a shipment](https://hiobuy.com/en/api-docs/fulfillment-shipments) | `POST /v1/fulfillment/shipments/{shipment_id}/cancel` | `shipment:create` | Live action |
| [Request a shipment intercept](https://hiobuy.com/en/api-docs/fulfillment-shipments) | `POST /v1/fulfillment/shipments/{shipment_id}/intercept` | `shipment:create` | Live action |

## 15 - Balance and transactions

Review available warehouse funds and filter transactions by date or resource. Warehouse balances are separate from AI credits.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [Check the warehouse balance](https://hiobuy.com/en/api-docs/fulfillment-balance) | `GET /v1/fulfillment/balance` | `warehouse:read` | Opt in |
| [List warehouse transactions](https://hiobuy.com/en/api-docs/fulfillment-finance) | `GET /v1/fulfillment/transactions` | `warehouse:read` | Opt in |

## 16 - Commerce AI

Discover the prepaid account first. Save its shop value as shop_domain. Estimate credit costs before submitting a text or image job. Poll the job before downloading its result.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [Discover your AI account](https://hiobuy.com/en/api-docs/commerce-ai) | `GET /v1/ai/account` | `product:translate` | Opt in |
| [Get credit prices](https://hiobuy.com/en/api-docs/commerce-ai) | `GET /v1/ai/credits/pricing` | `product:translate` | Opt in |
| [Check available credits](https://hiobuy.com/en/api-docs/commerce-ai) | `GET /v1/ai/credits` | `product:translate` | Opt in |
| [Estimate translation credits](https://hiobuy.com/en/api-docs/commerce-ai) | `POST /v1/ai/credits/estimate` | `product:translate` | Opt in |
| [List credit transactions](https://hiobuy.com/en/api-docs/commerce-ai) | `GET /v1/ai/credits/transactions` | `product:translate` | Opt in |
| [Translate product text](https://hiobuy.com/en/api-docs/commerce-ai) | `POST /v1/ai/text/translate` | `product:translate` | Live action |
| [Submit an image job](https://hiobuy.com/en/api-docs/commerce-ai) | `POST /v1/ai/image/jobs` | `product:translate` | Live action |
| [Poll an AI job](https://hiobuy.com/en/api-docs/commerce-ai) | `GET /v1/ai/jobs/{job_id}` | `product:translate` | Opt in |
| [Download the processed image](https://hiobuy.com/en/api-docs/commerce-ai) | `GET /v1/ai/assets/{job_id}.webp` | `product:translate` | Opt in |

## 17 - Supplier conversations

Check the App binding first. Keep end users isolated on your backend. Create a conversation, send a message and poll for replies. Close before rating.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [Check supplier inquiry access](https://hiobuy.com/en/api-docs/supplier-inquiry) | `GET /v1/ask/identity` | App key | Opt in |
| [Open a conversation](https://hiobuy.com/en/api-docs/supplier-inquiry-create) | `POST /v1/ask/conversations` | `supplier_inquiry:write` | Live action |
| [List conversations](https://hiobuy.com/en/api-docs/supplier-inquiry-list) | `GET /v1/ask/conversations` | `supplier_inquiry:read` | Opt in |
| [Get a conversation](https://hiobuy.com/en/api-docs/supplier-inquiry-list) | `GET /v1/ask/conversations/{id}` | `supplier_inquiry:read` | Opt in |
| [Send a text message](https://hiobuy.com/en/api-docs/supplier-inquiry-questions) | `POST /v1/ask/conversations/{id}/messages` | `supplier_inquiry:write` | Live action |
| [Read replies](https://hiobuy.com/en/api-docs/supplier-inquiry-list) | `GET /v1/ask/conversations/{id}/messages` | `supplier_inquiry:read` | Opt in |
| [Upload a message attachment](https://hiobuy.com/en/api-docs/supplier-inquiry) | `POST /v1/ask/conversations/{id}/attachments` | `supplier_inquiry:write` | Live action |
| [Download a message attachment](https://hiobuy.com/en/api-docs/supplier-inquiry) | `GET /v1/ask/attachments/{id}/content` | `supplier_inquiry:read` | Opt in |
| [Close a conversation](https://hiobuy.com/en/api-docs/supplier-inquiry) | `POST /v1/ask/conversations/{id}/close` | `supplier_inquiry:write` | Live action |
| [Read a rating](https://hiobuy.com/en/api-docs/supplier-inquiry) | `GET /v1/ask/conversations/{id}/rating` | `supplier_inquiry:read` | Opt in |
| [Rate a conversation](https://hiobuy.com/en/api-docs/supplier-inquiry) | `POST /v1/ask/conversations/{id}/rating` | `supplier_inquiry:write` | Live action |

## 18 - Requests for quotation

Requires RFQ access and HIOAsk opt-in. Start with one requirement. Read the latest version before changing a request or deciding on a quotation.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [Create an RFQ](https://hiobuy.com/en/api-docs/rfq) | `POST /v1/ask/rfqs` | `rfq:write` | Live action |
| [List RFQs](https://hiobuy.com/en/api-docs/rfq) | `GET /v1/ask/rfqs` | `rfq:read` | Opt in |
| [Get the latest RFQ version](https://hiobuy.com/en/api-docs/rfq) | `GET /v1/ask/rfqs/{id}` | `rfq:read` | Opt in |
| [Revise a requirement](https://hiobuy.com/en/api-docs/rfq) | `PATCH /v1/ask/rfqs/{id}/requirement` | `rfq:write` | Live action |
| [Answer a supplier question](https://hiobuy.com/en/api-docs/rfq) | `POST /v1/ask/rfqs/{id}/answers` | `rfq:write` | Live action |
| [Upload an RFQ attachment](https://hiobuy.com/en/api-docs/rfq) | `POST /v1/ask/rfqs/{id}/attachments` | `rfq:write` | Live action |
| [Download an RFQ attachment](https://hiobuy.com/en/api-docs/rfq) | `GET /v1/ask/rfqs/{id}/attachments/{attachmentId}/content` | `rfq:read` | Opt in |
| [List quotation versions](https://hiobuy.com/en/api-docs/rfq) | `GET /v1/ask/rfqs/{id}/quotations` | `rfq:read` | Opt in |
| [Read a quotation version](https://hiobuy.com/en/api-docs/rfq) | `GET /v1/ask/rfqs/{id}/quotations/{version}` | `rfq:read` | Opt in |
| [Request a quotation revision](https://hiobuy.com/en/api-docs/rfq) | `POST /v1/ask/rfqs/{id}/quotations/{version}/decision` | `rfq:write` | Live action |
| [Cancel an RFQ](https://hiobuy.com/en/api-docs/rfq) | `POST /v1/ask/rfqs/{id}/cancel` | `rfq:write` | Live action |
| [Create an RFQ batch](https://hiobuy.com/en/api-docs/rfq) | `POST /v1/ask/rfq-batches` | `rfq:write` | Live action |
| [Read batch results](https://hiobuy.com/en/api-docs/rfq) | `GET /v1/ask/rfq-batches/{id}` | `rfq:read` | Opt in |

## 19 - Support tickets

Compatibility store only. Tickets persist within the App. A successful response does not mean a support agent has received the ticket.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [List tickets](https://hiobuy.com/en/api-docs/support-tickets) | `GET /v1/support/tickets` | `support:read` | Opt in |
| [Create a ticket](https://hiobuy.com/en/api-docs/support-tickets) | `POST /v1/support/tickets` | `support:write` | Live action |
| [Read a ticket](https://hiobuy.com/en/api-docs/support-tickets) | `GET /v1/support/tickets/{ticket_id}` | `support:read` | Opt in |
| [Reply to a ticket](https://hiobuy.com/en/api-docs/support-tickets) | `POST /v1/support/tickets/{ticket_id}/messages` | `support:write` | Live action |

## 20 - Agent tool calls

Use the catalog in folder 02 to verify the tool ID and its input schema before calling a tool. This example retrieves product details and can consume quota.

| Request | Method and path | Key scopes | Execution |
| --- | --- | --- | --- |
| [Call the product detail tool](https://hiobuy.com/en/api-docs/product-detail) | `POST /ai/v1/tools/call` | `product:detail` | Opt in |

## Coverage and limitations

The collection covers 132 REST operations under `/v1`, two Agent API requests and two MCP calls. It omits administrative, retired, placeholder and unavailable operations. Invoices, transaction detail, returns and service requests are unavailable in production according to the public API definition. The order model exposes refund status. Refund operations are outside the public order guide.

Use the [error reference](https://hiobuy.com/en/api-docs/errors) to interpret failures and preserve the request ID. For a 401, check the selected environment and the raw API key. For a 403, check scopes, marketplace access and activation. For a 429, check quota before retrying. Never retry a payment blindly.
