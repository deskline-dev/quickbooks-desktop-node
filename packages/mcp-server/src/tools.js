"use strict";

/**
 * The tool surface. It mirrors the SDK's generic record layer: the
 * SDK exposes one RecordResource per record type with the same six
 * operations for all of them, so this server exposes one tool per
 * operation and takes the record type as a parameter. The record
 * type list is the SDK's RECORD_TYPES (63 types); reports come from
 * the SDK's Reports resource (90 report types, listed at runtime by
 * the API, so the report tool takes a free-form report name).
 */

const FALLBACK_RECORD_TYPES = [
  "customers", "items", "invoices", "payments", "vendors", "bills",
  "bill-payments", "accounts", "classes", "terms", "estimates",
  "sales-orders", "sales-receipts", "credit-memos", "purchase-orders",
  "employees", "customer-types", "vendor-types", "job-types",
  "sales-reps", "sales-tax-codes", "payment-methods", "ship-methods",
  "currencies", "price-levels", "checks", "deposits",
  "journal-entries", "transfers", "vendor-credits", "item-receipts",
  "other-names", "customer-messages", "vehicles", "date-driven-terms",
  "credit-card-charges", "credit-card-credits", "charges",
  "time-trackings", "sales-tax-payment-checks",
  "bill-payment-credit-cards", "ar-refund-credit-cards",
  "vehicle-mileages", "inventory-adjustments", "build-assemblies",
  "inventory-transfers", "liability-adjustments", "ytd-adjustments",
  "billing-rates", "payroll-wage-items", "payroll-non-wage-items",
  "inventory-sites", "inventory-site-locations", "unit-of-measure-sets",
  "workers-comp-codes", "to-dos", "company", "host", "preferences",
  "special-accounts", "item-sites", "deleted-lists",
  "deleted-transactions",
];

/** The SDK's RECORD_TYPES when the SDK is built, else the copy above. */
function getRecordTypes() {
  try {
    // eslint-disable-next-line global-require
    const sdk = require("deskline-quickbooks-desktop");
    if (Array.isArray(sdk.RECORD_TYPES) && sdk.RECORD_TYPES.length > 0) {
      return [...sdk.RECORD_TYPES];
    }
  } catch {
    // SDK not built yet; the fallback list above is the same 63 types.
  }
  return [...FALLBACK_RECORD_TYPES];
}

const WRITE_TOOLS = new Set([
  "qbd_create_record",
  "qbd_update_record",
  "qbd_void_record",
  "qbd_delete_record",
]);

function buildTools(recordTypes) {
  const recordType = {
    type: "string",
    enum: recordTypes,
    description: "QuickBooks Desktop record type, by its API name.",
  };
  const recordId = { type: "string", description: "The record's ID." };
  const editSequence = {
    type: "string",
    description:
      "The record's current editSequence. QuickBooks rejects the call when it is stale.",
  };
  return [
    {
      name: "qbd_list_records",
      description:
        "List one page of QuickBooks Desktop records of a given type from the connected company file, in real time. Returns the page plus its next cursor.",
      inputSchema: {
        type: "object",
        properties: {
          recordType,
          limit: { type: "number", description: "Page size." },
          cursor: { type: "string", description: "Cursor from a previous page." },
        },
        required: ["recordType"],
      },
    },
    {
      name: "qbd_get_record",
      description: "Get one QuickBooks Desktop record by ID.",
      inputSchema: {
        type: "object",
        properties: { recordType, recordId },
        required: ["recordType", "recordId"],
      },
    },
    {
      name: "qbd_create_record",
      description:
        "Create a QuickBooks Desktop record. The data object carries the record's fields.",
      inputSchema: {
        type: "object",
        properties: {
          recordType,
          data: { type: "object", description: "Fields for the new record." },
        },
        required: ["recordType", "data"],
      },
    },
    {
      name: "qbd_update_record",
      description:
        "Update a QuickBooks Desktop record. The data object must carry the record's current editSequence.",
      inputSchema: {
        type: "object",
        properties: {
          recordType,
          recordId,
          data: { type: "object", description: "Fields to change, including editSequence." },
        },
        required: ["recordType", "recordId", "data"],
      },
    },
    {
      name: "qbd_void_record",
      description: "Void a QuickBooks Desktop record, where QuickBooks supports voiding that type.",
      inputSchema: {
        type: "object",
        properties: { recordType, recordId, editSequence },
        required: ["recordType", "recordId", "editSequence"],
      },
    },
    {
      name: "qbd_delete_record",
      description:
        "Delete a QuickBooks Desktop record. Needs a delete-scoped Deskline API key; the server sends the required confirmation.",
      inputSchema: {
        type: "object",
        properties: { recordType, recordId, editSequence },
        required: ["recordType", "recordId", "editSequence"],
      },
    },
    {
      name: "qbd_list_reports",
      description: "List the report types available for the connected company file.",
      inputSchema: { type: "object", properties: {} },
    },
    {
      name: "qbd_get_report",
      description:
        "Run one report by its API name, for example profit-and-loss. Use qbd_list_reports to see the available names.",
      inputSchema: {
        type: "object",
        properties: {
          reportType: { type: "string", description: "The report's API name." },
          params: {
            type: "object",
            description: "Report parameters, such as date ranges, as key and value pairs.",
          },
        },
        required: ["reportType"],
      },
    },
    {
      name: "qbd_get_company",
      description: "Get company information for the connected company file.",
      inputSchema: { type: "object", properties: {} },
    },
    {
      name: "qbd_connection_status",
      description: "Get the status of the QuickBooks Desktop connection.",
      inputSchema: { type: "object", properties: {} },
    },
  ];
}

module.exports = { buildTools, getRecordTypes, WRITE_TOOLS, FALLBACK_RECORD_TYPES };
