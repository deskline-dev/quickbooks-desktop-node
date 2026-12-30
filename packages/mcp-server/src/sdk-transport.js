"use strict";

/**
 * The live transport. It executes tool calls through the Deskline
 * QuickBooks Desktop SDK in this repository, against the Deskline
 * API, with the caller's own API key. Nothing is stored and nothing
 * is cached here: each call is one real-time SDK call.
 */

function createSdkTransport(options = {}) {
  const apiKey = options.apiKey ?? process.env["DESKLINE_API_KEY"];
  if (!apiKey) {
    throw new Error(
      "DESKLINE_API_KEY is not set. Set it to your Deskline API key so the MCP server can call the Deskline API.",
    );
  }
  const connectionId =
    options.connectionId ?? process.env["DESKLINE_CONNECTION_ID"];
  // Required lazily: the SDK is a file dependency on the repo root
  // and its dist build is produced by the root build script.
  // eslint-disable-next-line global-require
  const sdk = require("deskline-quickbooks-desktop");
  const Client = sdk.DesklineQuickBooksClient ?? sdk.default;
  const client = new Client({
    apiKey,
    baseUrl: options.baseUrl ?? process.env["DESKLINE_BASE_URL"],
    fetch: options.fetch,
  });

  function bound() {
    if (!connectionId) {
      throw new Error(
        "DESKLINE_CONNECTION_ID is not set. Set it to the QuickBooks Desktop connection the tools should work on.",
      );
    }
    return client.forConnection(connectionId);
  }

  return {
    async listRecords(args) {
      const page = await bound()
        .records(args.recordType)
        .list({ limit: args.limit, cursor: args.cursor });
      return { data: page.data ?? [...page], nextCursor: page.nextCursor ?? null };
    },
    getRecord(args) {
      return bound().records(args.recordType).retrieve(args.recordId);
    },
    createRecord(args) {
      return bound().records(args.recordType).create(args.data ?? {});
    },
    updateRecord(args) {
      return bound().records(args.recordType).update(args.recordId, args.data ?? {});
    },
    voidRecord(args) {
      return bound().records(args.recordType).void(args.recordId, args.editSequence);
    },
    deleteRecord(args) {
      return bound().records(args.recordType).delete(args.recordId, args.editSequence);
    },
    listReports() {
      return bound().reports.list();
    },
    getReport(args) {
      return bound().reports.retrieve(args.reportType, args.params ?? {});
    },
    getCompany() {
      return bound().getCompany();
    },
    getStatus() {
      return bound().getStatus();
    },
  };
}

module.exports = { createSdkTransport };
