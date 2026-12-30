import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop inventory sites record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface InventorySite extends QbdRecord {
  name?: string;
}

export class InventorySites extends RecordResource<InventorySite> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "inventory-sites");
  }

  /** List inventory-sites on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<InventorySite>> {
    return super.list(params, options) as Promise<CursorPage<InventorySite>>;
  }
  /** Get one InventorySite by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<InventorySite> {
    return super.retrieve(recordId, options) as Promise<InventorySite>;
  }
  /** Create a InventorySite. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<InventorySite> {
    return super.create(input, options) as Promise<InventorySite>;
  }
  /** Update a InventorySite. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<InventorySite> {
    return super.update(recordId, input, options) as Promise<InventorySite>;
  }
  /** Delete a InventorySite. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<InventorySite> {
    return super.delete(recordId, editSequence, options) as Promise<InventorySite>;
  }
}
