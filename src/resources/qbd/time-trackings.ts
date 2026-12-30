import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop time trackings record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface TimeTracking extends QbdRecord {
  name?: string;
}

export class TimeTrackings extends RecordResource<TimeTracking> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "time-trackings");
  }

  /** List time-trackings on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<TimeTracking>> {
    return super.list(params, options) as Promise<CursorPage<TimeTracking>>;
  }
  /** Get one TimeTracking by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<TimeTracking> {
    return super.retrieve(recordId, options) as Promise<TimeTracking>;
  }
  /** Create a TimeTracking. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<TimeTracking> {
    return super.create(input, options) as Promise<TimeTracking>;
  }
  /** Update a TimeTracking. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<TimeTracking> {
    return super.update(recordId, input, options) as Promise<TimeTracking>;
  }
  /** Delete a TimeTracking. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<TimeTracking> {
    return super.delete(recordId, editSequence, options) as Promise<TimeTracking>;
  }
}
