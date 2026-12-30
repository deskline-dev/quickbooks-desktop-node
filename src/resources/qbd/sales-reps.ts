import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop sales reps record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface SalesRep extends QbdRecord {
  name?: string;
}

export class SalesReps extends RecordResource<SalesRep> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "sales-reps");
  }

  /** List sales-reps on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<SalesRep>> {
    return super.list(params, options) as Promise<CursorPage<SalesRep>>;
  }
  /** Get one SalesRep by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<SalesRep> {
    return super.retrieve(recordId, options) as Promise<SalesRep>;
  }
  /** Create a SalesRep. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<SalesRep> {
    return super.create(input, options) as Promise<SalesRep>;
  }
  /** Update a SalesRep. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<SalesRep> {
    return super.update(recordId, input, options) as Promise<SalesRep>;
  }
  /** Delete a SalesRep. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<SalesRep> {
    return super.delete(recordId, editSequence, options) as Promise<SalesRep>;
  }
}
