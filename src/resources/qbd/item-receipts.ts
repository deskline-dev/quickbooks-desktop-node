import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop item receipts record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface ItemReceipt extends QbdRecord {
  name?: string;
}

export class ItemReceipts extends RecordResource<ItemReceipt> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "item-receipts");
  }

  /** List item-receipts on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<ItemReceipt>> {
    return super.list(params, options) as Promise<CursorPage<ItemReceipt>>;
  }
  /** Get one ItemReceipt by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<ItemReceipt> {
    return super.retrieve(recordId, options) as Promise<ItemReceipt>;
  }
  /** Create a ItemReceipt. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<ItemReceipt> {
    return super.create(input, options) as Promise<ItemReceipt>;
  }
  /** Update a ItemReceipt. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<ItemReceipt> {
    return super.update(recordId, input, options) as Promise<ItemReceipt>;
  }
  /** Void a ItemReceipt. */
  void(recordId: string, editSequence: string, options?: RequestOptions): Promise<ItemReceipt> {
    return super.void(recordId, editSequence, options) as Promise<ItemReceipt>;
  }
  /** Delete a ItemReceipt. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<ItemReceipt> {
    return super.delete(recordId, editSequence, options) as Promise<ItemReceipt>;
  }
}
