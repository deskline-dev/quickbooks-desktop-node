/**
 * The record layer. Every QuickBooks Desktop record type shares the
 * same six operations against one connection:
 *
 *   GET    /v1/connections/{id}/{recordType}            list
 *   POST   /v1/connections/{id}/{recordType}            create
 *   GET    /v1/connections/{id}/{recordType}/{recordId}  get
 *   PATCH  /v1/connections/{id}/{recordType}/{recordId}  update
 *   DELETE /v1/connections/{id}/{recordType}/{recordId}  delete
 *   POST   /v1/connections/{id}/{recordType}/{recordId}/void  void
 *
 * Updates require the record's current `editSequence`; a stale value
 * fails with a typed error and changes nothing. Deletes need a
 * delete-scoped API key, `confirm: true`, and the current
 * `editSequence`. Fields the client does not model round-trip
 * untouched, exactly as they do over REST.
 */
import { CursorPage } from "../../core/pagination";
import type { RequestOptions } from "../../core/request";

export interface QbdRecord {
  id?: string;
  editSequence?: string;
  [key: string]: unknown;
}

export interface ListParams {
  limit?: number;
  cursor?: string;
  sort?: string;
  updatedAfter?: string;
}

export interface RecordTransport {
  request<T>(
    method: string,
    path: string,
    body?: unknown,
    options?: RequestOptions,
  ): Promise<T>;
  listPage<T>(
    path: string,
    params?: ListParams,
    options?: RequestOptions,
  ): Promise<CursorPage<T>>;
}

const seg = (value: string): string => encodeURIComponent(value);

export class RecordResource<T extends QbdRecord = QbdRecord> {
  constructor(
    protected readonly transport: RecordTransport,
    protected readonly connectionId: string,
    readonly recordType: string,
  ) {}

  protected base(): string {
    return `/v1/connections/${seg(this.connectionId)}/${this.recordType}`;
  }

  /** List one page of records. */
  list(
    params: ListParams = {},
    options?: RequestOptions,
  ): Promise<CursorPage<T>> {
    return this.transport.listPage<T>(this.base(), params, options);
  }

  /** Fetch every record of this type, following cursors. */
  async listAll(
    params: ListParams = {},
    options?: RequestOptions,
  ): Promise<T[]> {
    const out: T[] = [];
    for await (const item of await this.list(params, options)) out.push(item);
    return out;
  }

  /** Get one record by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<T> {
    return this.transport.request<T>(
      "GET",
      `${this.base()}/${seg(recordId)}`,
      undefined,
      options,
    );
  }

  /** Create a record. Retried safely: writes carry an idempotency key. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<T> {
    return this.transport.request<T>("POST", this.base(), input, options);
  }

  /** Update a record. `input` must carry the current `editSequence`. */
  update(
    recordId: string,
    input: Record<string, unknown>,
    options?: RequestOptions,
  ): Promise<T> {
    return this.transport.request<T>(
      "PATCH",
      `${this.base()}/${seg(recordId)}`,
      input,
      options,
    );
  }

  /** Void a record where QuickBooks supports voiding it. */
  void(
    recordId: string,
    editSequence: string,
    options?: RequestOptions,
  ): Promise<T> {
    return this.transport.request<T>(
      "POST",
      `${this.base()}/${seg(recordId)}/void`,
      { editSequence, confirm: true },
      options,
    );
  }

  /** Delete a record. Needs a delete-scoped key and `confirm: true`. */
  delete(
    recordId: string,
    editSequence: string,
    options?: RequestOptions,
  ): Promise<T> {
    return this.transport.request<T>(
      "DELETE",
      `${this.base()}/${seg(recordId)}`,
      { editSequence, confirm: true },
      options,
    );
  }

  /** Merge custom fields into a record without dropping existing ones. */
  async setCustomFields(
    recordId: string,
    fields: Record<string, string>,
    options?: RequestOptions,
  ): Promise<T> {
    return this.transport.request<T>(
      "POST",
      `/v1/connections/${seg(this.connectionId)}/${this.recordType}/` +
        `${seg(recordId)}/set-custom-fields`,
      { fields },
      options,
    );
  }
}

/** The 63 record types in the QuickBooks Desktop API. */
export const RECORD_TYPES = [
  "customers",
  "items",
  "invoices",
  "payments",
  "vendors",
  "bills",
  "bill-payments",
  "accounts",
  "classes",
  "terms",
  "estimates",
  "sales-orders",
  "sales-receipts",
  "credit-memos",
  "purchase-orders",
  "employees",
  "customer-types",
  "vendor-types",
  "job-types",
  "sales-reps",
  "sales-tax-codes",
  "payment-methods",
  "ship-methods",
  "currencies",
  "price-levels",
  "checks",
  "deposits",
  "journal-entries",
  "transfers",
  "vendor-credits",
  "item-receipts",
  "other-names",
  "customer-messages",
  "vehicles",
  "date-driven-terms",
  "credit-card-charges",
  "credit-card-credits",
  "charges",
  "time-trackings",
  "sales-tax-payment-checks",
  "bill-payment-credit-cards",
  "ar-refund-credit-cards",
  "vehicle-mileages",
  "inventory-adjustments",
  "build-assemblies",
  "inventory-transfers",
  "liability-adjustments",
  "ytd-adjustments",
  "billing-rates",
  "payroll-wage-items",
  "payroll-non-wage-items",
  "inventory-sites",
  "inventory-site-locations",
  "unit-of-measure-sets",
  "workers-comp-codes",
  "to-dos",
  "company",
  "host",
  "preferences",
  "special-accounts",
  "item-sites",
  "deleted-lists",
  "deleted-transactions",
] as const;

export type RecordType = (typeof RECORD_TYPES)[number];

/** Read a custom field value from a record, or undefined when absent. */
export function getCustomField(
  record: QbdRecord,
  name: string,
): string | undefined {
  const fields = record?.customFields;
  if (fields && typeof fields === "object") {
    const value = (fields as Record<string, unknown>)[name];
    return typeof value === "string" ? value : undefined;
  }
  return undefined;
}

/** Return a copy of `input` with custom fields merged in. */
export function withCustomFields(
  input: Record<string, unknown>,
  fields: Record<string, string>,
): Record<string, unknown> {
  const existing =
    input.customFields && typeof input.customFields === "object"
      ? (input.customFields as Record<string, unknown>)
      : {};
  return { ...input, customFields: { ...existing, ...fields } };
}
