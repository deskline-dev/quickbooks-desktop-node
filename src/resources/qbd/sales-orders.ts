import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop sales orders record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface SalesOrder extends QbdRecord {
  name?: string;
}

export class SalesOrders extends RecordResource<SalesOrder> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "sales-orders");
  }

  /** List sales-orders on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<SalesOrder>> {
    return super.list(params, options) as Promise<CursorPage<SalesOrder>>;
  }
  /** Get one SalesOrder by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<SalesOrder> {
    return super.retrieve(recordId, options) as Promise<SalesOrder>;
  }
  /** Create a SalesOrder. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<SalesOrder> {
    return super.create(input, options) as Promise<SalesOrder>;
  }
  /** Update a SalesOrder. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<SalesOrder> {
    return super.update(recordId, input, options) as Promise<SalesOrder>;
  }
  /** Delete a SalesOrder. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<SalesOrder> {
    return super.delete(recordId, editSequence, options) as Promise<SalesOrder>;
  }
}
