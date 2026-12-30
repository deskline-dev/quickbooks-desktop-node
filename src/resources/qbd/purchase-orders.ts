import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop purchase orders record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface PurchaseOrder extends QbdRecord {
  name?: string;
}

export class PurchaseOrders extends RecordResource<PurchaseOrder> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "purchase-orders");
  }

  /** List purchase-orders on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<PurchaseOrder>> {
    return super.list(params, options) as Promise<CursorPage<PurchaseOrder>>;
  }
  /** Get one PurchaseOrder by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<PurchaseOrder> {
    return super.retrieve(recordId, options) as Promise<PurchaseOrder>;
  }
  /** Create a PurchaseOrder. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<PurchaseOrder> {
    return super.create(input, options) as Promise<PurchaseOrder>;
  }
  /** Update a PurchaseOrder. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<PurchaseOrder> {
    return super.update(recordId, input, options) as Promise<PurchaseOrder>;
  }
  /** Delete a PurchaseOrder. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<PurchaseOrder> {
    return super.delete(recordId, editSequence, options) as Promise<PurchaseOrder>;
  }
}
