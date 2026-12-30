import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop price levels record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface PriceLevel extends QbdRecord {
  name?: string;
}

export class PriceLevels extends RecordResource<PriceLevel> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "price-levels");
  }

  /** List price-levels on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<PriceLevel>> {
    return super.list(params, options) as Promise<CursorPage<PriceLevel>>;
  }
  /** Get one PriceLevel by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<PriceLevel> {
    return super.retrieve(recordId, options) as Promise<PriceLevel>;
  }
  /** Create a PriceLevel. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<PriceLevel> {
    return super.create(input, options) as Promise<PriceLevel>;
  }
  /** Update a PriceLevel. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<PriceLevel> {
    return super.update(recordId, input, options) as Promise<PriceLevel>;
  }
  /** Delete a PriceLevel. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<PriceLevel> {
    return super.delete(recordId, editSequence, options) as Promise<PriceLevel>;
  }
}
