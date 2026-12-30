import { RecordResource, type QbdRecord } from "./records";
import { CursorPage } from "../../core/pagination";
import type { ListParams } from "./records";
import type { RequestOptions } from "../../core/request";

/**
 * A QuickBooks Desktop workers comp codes record. Fields beyond the
 * common ones below are carried through untouched, as over REST.
 */
export interface WorkersCompCode extends QbdRecord {
  name?: string;
}

export class WorkersCompCodes extends RecordResource<WorkersCompCode> {
  constructor(transport: ConstructorParameters<typeof RecordResource>[0], connectionId: string) {
    super(transport, connectionId, "workers-comp-codes");
  }

  /** List workers-comp-codes on this connection, one cursor page at a time. */
  list(params: ListParams = {}, options?: RequestOptions): Promise<CursorPage<WorkersCompCode>> {
    return super.list(params, options) as Promise<CursorPage<WorkersCompCode>>;
  }
  /** Get one WorkersCompCode by ID. */
  retrieve(recordId: string, options?: RequestOptions): Promise<WorkersCompCode> {
    return super.retrieve(recordId, options) as Promise<WorkersCompCode>;
  }
  /** Create a WorkersCompCode. */
  create(input: Record<string, unknown>, options?: RequestOptions): Promise<WorkersCompCode> {
    return super.create(input, options) as Promise<WorkersCompCode>;
  }
  /** Update a WorkersCompCode. `input` must carry the current `editSequence`. */
  update(recordId: string, input: Record<string, unknown>, options?: RequestOptions): Promise<WorkersCompCode> {
    return super.update(recordId, input, options) as Promise<WorkersCompCode>;
  }
  /** Delete a WorkersCompCode. Needs a delete-scoped key, confirm, and editSequence. */
  delete(recordId: string, editSequence: string, options?: RequestOptions): Promise<WorkersCompCode> {
    return super.delete(recordId, editSequence, options) as Promise<WorkersCompCode>;
  }
}
