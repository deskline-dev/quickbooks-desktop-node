import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop unit of measure sets record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface UnitOfMeasureSet extends QbdRecord {
  name?: string;
}

export class UnitOfMeasureSets extends RecordResource<UnitOfMeasureSet> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "unit-of-measure-sets");
  }

  /** List unit-of-measure-sets on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<UnitOfMeasureSet>> {
    return super.list(params, options) as Promise<CursorPage<UnitOfMeasureSet>>;
  }
  /** Get one UnitOfMeasureSet by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<UnitOfMeasureSet> {
    return super.retrieve(recordId, options) as Promise<UnitOfMeasureSet>;
  }
  /** Create a UnitOfMeasureSet. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<UnitOfMeasureSet> {
    return super.create(input, options) as Promise<UnitOfMeasureSet>;
  }
  /** Update a UnitOfMeasureSet. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<UnitOfMeasureSet> {
    return super.update(recordId, input, options) as Promise<UnitOfMeasureSet>;
  }
  /** Delete a UnitOfMeasureSet. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<UnitOfMeasureSet> {
    return super.delete(recordId, editSequence, options) as Promise<UnitOfMeasureSet>;
  }
}
