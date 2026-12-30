# quickbooks-desktop-node

### QuickBooks Desktop and Enterprise real-time API for Node.js, Python, and REST

[Website](https://deskline.dev) - [Docs](https://deskline.dev/docs) - [API reference](api.md)

Deskline gives your application live access to a QuickBooks Desktop or
QuickBooks Enterprise company file. Records are read and written as the
company file changes, through the Intuit Web Connector running on the
machine where QuickBooks lives. There is no synced copy and no cache
layer between you and QuickBooks: a list call returns what QuickBooks
holds right now.

This repository is the Deskline **Node.js** library, for server-side
TypeScript and JavaScript. For Python, see
[quickbooks-desktop-python](https://github.com/deskline-dev/quickbooks-desktop-python).

## MCP server

Deskline hosts an MCP server your AI tools can call directly:

```
https://deskline.dev/mcp
```

The read-only variant, `https://deskline.dev/mcp/read-only`, refuses
writes. Sign-in is OAuth in the browser, so no API key is copied into
the AI tool. QuickBooks Desktop and the Web Connector must be running
on the connected computer.

This repository also carries the MCP server package at
[packages/mcp-server](packages/mcp-server), for running the same
tool surface yourself over stdio or HTTP with your own Deskline API
key.

## Installation

```sh
npm install deskline-quickbooks-desktop
```

Not on npm yet in this first release line: install from the repository
checkout and run `npm run build`, or use the GitHub release tarball.
The package has **zero runtime dependencies** and runs on Node 18 or
later.

## Usage

```ts
import Deskline from "deskline-quickbooks-desktop";

const client = new Deskline({
  apiKey: process.env["DESKLINE_API_KEY"],
});

// One end user per customer, then a hosted connect session so they
// can link their company file in the browser.
const endUser = await client.endUsers.create({ name: "Acme Co" });
const session = await client.authSessions.create({ endUserId: endUser.id });
console.log("Send your customer here:", session.url);

// Once a company file is connected, bind to its connection.
const qbd = client.forConnection("conn_...");

// Auto-pagination: this walks every page for you.
for await (const invoice of await qbd.invoices.list({ limit: 50 })) {
  console.log(invoice.id, invoice.totalAmount);
}

const customer = await qbd.customers.create({ name: "New Customer" });
console.log("created", customer.id);
```

Every record call takes the connection from the bound client, so a
call cannot land in the wrong company file.

## What is covered

- **63 record types**: list, get, create, update, and
  safeguarded delete, plus void on the 18 types QuickBooks
  allows voiding. The full list is in [api.md](api.md).
- **90 reports**, including profit and loss, balance sheet,
  trial balance, general ledger, AR and AP aging, and sales and
  purchasing summaries, through `qbd.reports`.
- **Custom fields** on records and lines, with `setCustomFields`
  merging instead of overwriting.
- **Batch**: up to 25 operations per call against one connection, in
  order, with per-operation results and a preview mode.
- **Raw qbXML passthrough** for anything the typed surface does not
  model yet.
- **Change feed**: an opt-in per-connection feed of creates, updates,
  and deletes, including deleted IDs.
- **Webhooks** with signed deliveries, plus a signature verification
  helper in this package.
- **Hosted connect**: end users and auth sessions, so your customers
  connect QuickBooks through a Deskline-hosted page.

## Handling errors

Every error uses one envelope, and this library raises it as a
`DesklineError` with `status`, `code`, `message`, `fix`, `guideUrl`,
and `requestId` fields:

```ts
import { DesklineError } from "deskline-quickbooks-desktop";

try {
  await qbd.invoices.retrieve("80000001-1234567890");
} catch (err) {
  if (err instanceof DesklineError) {
    console.log(err.status, err.code, err.message);
    console.log("Fix:", err.fix, "Request:", err.requestId);
  } else {
    throw err;
  }
}
```

Network failures raise `APIConnectionError`, and timeouts raise
`APIConnectionTimeoutError`.

### Retries

Reads are retried up to 2 times by default with exponential backoff.
Writes are retried only when they carry an idempotency key, and this
client attaches one to every write automatically unless you pass
`idempotencyKey: false`, so a retried write cannot create a duplicate
record. Configure with `maxRetries` on the client or per request.
Statuses retried: 429, 502, 503, 504, plus connection errors.

### Timeouts

Requests time out after 120 seconds by default, because a record call
can wait for the Web Connector to check in. Set `timeout` on the
client or per request to change it. A timed-out request raises
`APIConnectionTimeoutError` and follows the same retry rules.

## Auto-pagination

List methods return a page object that is also an async iterable:

```ts
const page = await qbd.invoices.list({ limit: 100 });
for (const invoice of page.data) console.log(invoice.id);
if (page.hasNextPage()) {
  const next = await page.getNextPage();
}
// Or collect everything:
const all = await qbd.invoices.listAll();
```

Cursors stay valid for 24 hours. Iteration stops on an empty page or
a repeated cursor, so it cannot loop forever.

## Advanced usage

### Raw responses and custom requests

`client.request(method, path, body)` calls any documented operation
directly, including the ones in [openapi.json](openapi.json) that do
not have a typed wrapper yet.

### Custom fetch and logging hooks

Pass `fetch` in the client options to route requests through your own
fetch implementation, proxy, or test double. Pass `sleep` to control
retry delays in tests.

### Updates and editSequence

QuickBooks guards concurrent edits with an `editSequence` value on
every record. Updates must send the current value; a stale value
fails with a typed error and changes nothing. Deletes need a
delete-scoped API key, `confirm: true` (this client sends it), and
the current `editSequence`.

## Versioning

This library follows semantic versioning. The version is managed by
release-please; see [CHANGELOG.md](CHANGELOG.md).

## Requirements

Node.js 18 or later.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Most of this library is
generated from the Deskline OpenAPI document bundled at
[openapi.json](openapi.json); hand-written code lives in `src/core`
and the resource wrappers.

## License

Apache License 2.0. See [LICENSE](LICENSE). This license covers this
client library and the bundled API specification only. The Deskline
service itself is a hosted product and is not part of this repository.
