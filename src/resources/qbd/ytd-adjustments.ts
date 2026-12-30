import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop ytd adjustments record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface YtdAdjustment extends QbdRecord {
  name?: string;
}

export class YtdAdjustments extends RecordResource<YtdAdjustment> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "ytd-adjustments");
  }

  /** List ytd-adjustments on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<YtdAdjustment>> {
    return super.list(params, options) as Promise<CursorPage<YtdAdjustment>>;
  }
  /** Get one YtdAdjustment by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<YtdAdjustment> {
    return super.retrieve(recordId, options) as Promise<YtdAdjustment>;
  }
  /** Create a YtdAdjustment. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<YtdAdjustment> {
    return super.create(input, options) as Promise<YtdAdjustment>;
  }
  /** Delete a YtdAdjustment. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<YtdAdjustment> {
    return super.delete(recordId, editSequence, options) as Promise<YtdAdjustment>;
  }
}
