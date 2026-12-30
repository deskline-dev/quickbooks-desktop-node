import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop estimates record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface Estimate extends QbdRecord {
  name?: string;
}

export class Estimates extends RecordResource<Estimate> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "estimates");
  }

  /** List estimates on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<Estimate>> {
    return super.list(params, options) as Promise<CursorPage<Estimate>>;
  }
  /** Get one Estimate by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<Estimate> {
    return super.retrieve(recordId, options) as Promise<Estimate>;
  }
  /** Create a Estimate. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<Estimate> {
    return super.create(input, options) as Promise<Estimate>;
  }
  /** Update a Estimate. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<Estimate> {
    return super.update(recordId, input, options) as Promise<Estimate>;
  }
  /** Delete a Estimate. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<Estimate> {
    return super.delete(recordId, editSequence, options) as Promise<Estimate>;
  }
}
