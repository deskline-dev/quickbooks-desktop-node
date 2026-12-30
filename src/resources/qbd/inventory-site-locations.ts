import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop inventory site locations record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface InventorySiteLocation extends QbdRecord {
  name?: string;
}

export class InventorySiteLocations extends RecordResource<InventorySiteLocation> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "inventory-site-locations");
  }

  /** List inventory-site-locations on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<InventorySiteLocation>> {
    return super.list(params, options) as Promise<CursorPage<InventorySiteLocation>>;
  }
  /** Get one InventorySiteLocation by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<InventorySiteLocation> {
    return super.retrieve(recordId, options) as Promise<InventorySiteLocation>;
  }
  /** Create a InventorySiteLocation. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<InventorySiteLocation> {
    return super.create(input, options) as Promise<InventorySiteLocation>;
  }
  /** Update a InventorySiteLocation. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<InventorySiteLocation> {
    return super.update(recordId, input, options) as Promise<InventorySiteLocation>;
  }
  /** Delete a InventorySiteLocation. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<InventorySiteLocation> {
    return super.delete(recordId, editSequence, options) as Promise<InventorySiteLocation>;
  }
}
