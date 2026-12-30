import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop inventory transfers record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface InventoryTransfer extends QbdRecord {
  name?: string;
}

export class InventoryTransfers extends RecordResource<InventoryTransfer> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "inventory-transfers");
  }

  /** List inventory-transfers on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<InventoryTransfer>> {
    return super.list(params, options) as Promise<CursorPage<InventoryTransfer>>;
  }
  /** Get one InventoryTransfer by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<InventoryTransfer> {
    return super.retrieve(recordId, options) as Promise<InventoryTransfer>;
  }
  /** Create a InventoryTransfer. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<InventoryTransfer> {
    return super.create(input, options) as Promise<InventoryTransfer>;
  }
  /** Delete a InventoryTransfer. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<InventoryTransfer> {
    return super.delete(recordId, editSequence, options) as Promise<InventoryTransfer>;
  }
}
