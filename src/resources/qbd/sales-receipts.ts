import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop sales receipts record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface SalesReceipt extends QbdRecord {
  name?: string;
}

export class SalesReceipts extends RecordResource<SalesReceipt> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "sales-receipts");
  }

  /** List sales-receipts on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<SalesReceipt>> {
    return super.list(params, options) as Promise<CursorPage<SalesReceipt>>;
  }
  /** Get one SalesReceipt by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<SalesReceipt> {
    return super.retrieve(recordId, options) as Promise<SalesReceipt>;
  }
  /** Create a SalesReceipt. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<SalesReceipt> {
    return super.create(input, options) as Promise<SalesReceipt>;
  }
  /** Update a SalesReceipt. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<SalesReceipt> {
    return super.update(recordId, input, options) as Promise<SalesReceipt>;
  }
  /** Void a SalesReceipt. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<SalesReceipt> {
    return super.void(recordId, editSequence, options) as Promise<SalesReceipt>;
  }
  /** Delete a SalesReceipt. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<SalesReceipt> {
    return super.delete(recordId, editSequence, options) as Promise<SalesReceipt>;
  }
}
