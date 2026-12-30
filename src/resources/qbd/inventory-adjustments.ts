import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop inventory adjustments record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface InventoryAdjustment extends QbdRecord {
  name?: string;
}

export class InventoryAdjustments extends RecordResource<InventoryAdjustment> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "inventory-adjustments");
  }

  /** List inventory-adjustments on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<InventoryAdjustment>> {
    return super.list(params, options) as Promise<CursorPage<InventoryAdjustment>>;
  }
  /** Get one InventoryAdjustment by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<InventoryAdjustment> {
    return super.retrieve(recordId, options) as Promise<InventoryAdjustment>;
  }
  /** Create a InventoryAdjustment. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<InventoryAdjustment> {
    return super.create(input, options) as Promise<InventoryAdjustment>;
  }
  /** Delete a InventoryAdjustment. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<InventoryAdjustment> {
    return super.delete(recordId, editSequence, options) as Promise<InventoryAdjustment>;
  }
}
