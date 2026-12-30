import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop liability adjustments record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface LiabilityAdjustment extends QbdRecord {
  name?: string;
}

export class LiabilityAdjustments extends RecordResource<LiabilityAdjustment> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "liability-adjustments");
  }

  /** List liability-adjustments on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<LiabilityAdjustment>> {
    return super.list(params, options) as Promise<CursorPage<LiabilityAdjustment>>;
  }
  /** Get one LiabilityAdjustment by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<LiabilityAdjustment> {
    return super.retrieve(recordId, options) as Promise<LiabilityAdjustment>;
  }
  /** Create a LiabilityAdjustment. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<LiabilityAdjustment> {
    return super.create(input, options) as Promise<LiabilityAdjustment>;
  }
  /** Delete a LiabilityAdjustment. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<LiabilityAdjustment> {
    return super.delete(recordId, editSequence, options) as Promise<LiabilityAdjustment>;
  }
}
